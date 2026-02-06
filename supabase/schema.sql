-- =====================================================
-- SNEAKERZONE.ID - Supabase Database Schema
-- Run this in Supabase SQL Editor to create all tables
-- =====================================================
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- =====================================================
-- TABLES
-- =====================================================
-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT NOT NULL,
    name TEXT,
    phone TEXT,
    address TEXT,
    role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- Categories table
CREATE TABLE public.categories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- Brands table
CREATE TABLE public.brands (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    logo_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- Products table
CREATE TABLE public.products (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    price DECIMAL(12, 2) NOT NULL,
    original_price DECIMAL(12, 2),
    discount_percentage INTEGER,
    category_id UUID REFERENCES public.categories(id) ON DELETE
    SET NULL,
        brand_id UUID REFERENCES public.brands(id) ON DELETE
    SET NULL,
        images TEXT [] DEFAULT ARRAY []::TEXT [],
        avg_rating DECIMAL(3, 2) DEFAULT 0,
        review_count INTEGER DEFAULT 0,
        is_new_arrival BOOLEAN DEFAULT false,
        is_top_selling BOOLEAN DEFAULT false,
        created_at TIMESTAMPTZ DEFAULT NOW()
);
-- Product variants table
CREATE TABLE public.product_variants (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    color TEXT NOT NULL,
    color_hex TEXT NOT NULL,
    size INTEGER NOT NULL,
    stock INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- Reviews table
CREATE TABLE public.reviews (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    rating INTEGER NOT NULL CHECK (
        rating >= 1
        AND rating <= 5
    ),
    content TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- Cart items table
CREATE TABLE public.cart_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    variant_id UUID REFERENCES public.product_variants(id) ON DELETE CASCADE NOT NULL,
    quantity INTEGER DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, variant_id)
);
-- Orders table
CREATE TABLE public.orders (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE
    SET NULL NOT NULL,
        status TEXT DEFAULT 'pending' CHECK (
            status IN (
                'pending',
                'paid',
                'processing',
                'shipped',
                'delivered',
                'cancelled'
            )
        ),
        subtotal DECIMAL(12, 2) NOT NULL,
        discount DECIMAL(12, 2) DEFAULT 0,
        delivery_fee DECIMAL(12, 2) DEFAULT 50000,
        total DECIMAL(12, 2) NOT NULL,
        promo_code TEXT,
        xendit_invoice_id TEXT,
        payment_status TEXT DEFAULT 'pending' CHECK (
            payment_status IN ('pending', 'paid', 'expired', 'failed')
        ),
        shipping_address JSONB NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
);
-- Order items table
CREATE TABLE public.order_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE
    SET NULL NOT NULL,
        variant_id UUID REFERENCES public.product_variants(id) ON DELETE
    SET NULL NOT NULL,
        quantity INTEGER NOT NULL,
        price DECIMAL(12, 2) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
);
-- =====================================================
-- INDEXES
-- =====================================================
CREATE INDEX idx_products_category ON public.products(category_id);
CREATE INDEX idx_products_brand ON public.products(brand_id);
CREATE INDEX idx_products_slug ON public.products(slug);
CREATE INDEX idx_products_new_arrival ON public.products(is_new_arrival);
CREATE INDEX idx_products_top_selling ON public.products(is_top_selling);
CREATE INDEX idx_product_variants_product ON public.product_variants(product_id);
CREATE INDEX idx_reviews_product ON public.reviews(product_id);
CREATE INDEX idx_reviews_user ON public.reviews(user_id);
CREATE INDEX idx_cart_items_user ON public.cart_items(user_id);
CREATE INDEX idx_orders_user ON public.orders(user_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_order_items_order ON public.order_items(order_id);
-- =====================================================
-- HELPER FUNCTION FOR ADMIN CHECK (avoids recursion)
-- =====================================================
CREATE OR REPLACE FUNCTION public.is_admin() RETURNS BOOLEAN AS $$ BEGIN RETURN EXISTS (
        SELECT 1
        FROM public.users
        WHERE id = auth.uid()
            AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;
-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================
-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
-- =====================================================
-- USER POLICIES
-- =====================================================
-- Users can view their own profile
CREATE POLICY "Users can view own profile" ON public.users FOR
SELECT USING (auth.uid() = id);
-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON public.users FOR
UPDATE USING (auth.uid() = id);
-- New users can insert their profile (triggered by signup)
CREATE POLICY "Enable insert for authenticated users" ON public.users FOR
INSERT WITH CHECK (auth.uid() = id);
-- =====================================================
-- PUBLIC READ POLICIES (no auth required)
-- =====================================================
CREATE POLICY "Anyone can view categories" ON public.categories FOR
SELECT USING (true);
CREATE POLICY "Anyone can view brands" ON public.brands FOR
SELECT USING (true);
CREATE POLICY "Anyone can view products" ON public.products FOR
SELECT USING (true);
CREATE POLICY "Anyone can view product variants" ON public.product_variants FOR
SELECT USING (true);
CREATE POLICY "Anyone can view reviews" ON public.reviews FOR
SELECT USING (true);
-- =====================================================
-- REVIEW POLICIES
-- =====================================================
CREATE POLICY "Users can create reviews" ON public.reviews FOR
INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own reviews" ON public.reviews FOR
UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own reviews" ON public.reviews FOR DELETE USING (auth.uid() = user_id);
-- =====================================================
-- CART POLICIES
-- =====================================================
CREATE POLICY "Users can view own cart" ON public.cart_items FOR
SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can add to cart" ON public.cart_items FOR
INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own cart" ON public.cart_items FOR
UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete from cart" ON public.cart_items FOR DELETE USING (auth.uid() = user_id);
-- =====================================================
-- ORDER POLICIES
-- =====================================================
-- Users can view their own orders
CREATE POLICY "Users can view own orders" ON public.orders FOR
SELECT USING (auth.uid() = user_id);
-- Users can create their own orders
CREATE POLICY "Users can create orders" ON public.orders FOR
INSERT WITH CHECK (auth.uid() = user_id);
-- Order items viewable by order owner
CREATE POLICY "Order items viewable by order owner" ON public.order_items FOR
SELECT USING (
        EXISTS (
            SELECT 1
            FROM public.orders
            WHERE orders.id = order_items.order_id
                AND orders.user_id = auth.uid()
        )
    );
-- Order items insertable by order owner
CREATE POLICY "Order items insertable by order owner" ON public.order_items FOR
INSERT WITH CHECK (
        EXISTS (
            SELECT 1
            FROM public.orders
            WHERE orders.id = order_id
                AND orders.user_id = auth.uid()
        )
    );
-- =====================================================
-- ADMIN POLICIES (using helper function to avoid recursion)
-- =====================================================
-- Admins can view all users
CREATE POLICY "Admins can view all users" ON public.users FOR
SELECT USING (public.is_admin());
-- Admins can manage categories
CREATE POLICY "Admins can manage categories" ON public.categories FOR ALL USING (public.is_admin());
-- Admins can manage brands
CREATE POLICY "Admins can manage brands" ON public.brands FOR ALL USING (public.is_admin());
-- Admins can manage products
CREATE POLICY "Admins can manage products" ON public.products FOR ALL USING (public.is_admin());
-- Admins can manage product variants
CREATE POLICY "Admins can manage product_variants" ON public.product_variants FOR ALL USING (public.is_admin());
-- Admins can view all orders
CREATE POLICY "Admins can view all orders" ON public.orders FOR
SELECT USING (public.is_admin());
-- Admins can update orders
CREATE POLICY "Admins can update orders" ON public.orders FOR
UPDATE USING (public.is_admin());
-- Admins can view all order items
CREATE POLICY "Admins can view all order items" ON public.order_items FOR
SELECT USING (public.is_admin());
-- =====================================================
-- FUNCTIONS & TRIGGERS
-- =====================================================
-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS TRIGGER AS $$ BEGIN
INSERT INTO public.users (id, email, name)
VALUES (
        NEW.id,
        NEW.email,
        COALESCE(
            NEW.raw_user_meta_data->>'name',
            NEW.raw_user_meta_data->>'full_name',
            split_part(NEW.email, '@', 1)
        )
    );
RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
-- Trigger for new user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER
INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
-- Function to update product rating when reviews change
CREATE OR REPLACE FUNCTION public.update_product_rating() RETURNS TRIGGER AS $$ BEGIN
UPDATE public.products
SET avg_rating = (
        SELECT COALESCE(AVG(rating), 0)
        FROM public.reviews
        WHERE product_id = COALESCE(NEW.product_id, OLD.product_id)
    ),
    review_count = (
        SELECT COUNT(*)
        FROM public.reviews
        WHERE product_id = COALESCE(NEW.product_id, OLD.product_id)
    )
WHERE id = COALESCE(NEW.product_id, OLD.product_id);
RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
-- Trigger for review changes
DROP TRIGGER IF EXISTS on_review_change ON public.reviews;
CREATE TRIGGER on_review_change
AFTER
INSERT
    OR
UPDATE
    OR DELETE ON public.reviews FOR EACH ROW EXECUTE FUNCTION public.update_product_rating();
-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================
SELECT 'Schema created successfully! Now run seed.sql to add sample data.' as message;