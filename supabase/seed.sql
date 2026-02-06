-- =====================================================
-- SNEAKERZONE.ID - Seed Data
-- Run this in Supabase SQL Editor after schema.sql
-- =====================================================
-- =====================================================
-- CATEGORIES
-- =====================================================
INSERT INTO public.categories (id, name, slug, image_url)
VALUES (
        'c1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'Jerseys',
        'jerseys',
        'https://images.unsplash.com/photo-1580087256394-dc596e1c8f4f?w=400&h=400&fit=crop'
    ),
    (
        'c2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'Footwares',
        'footwares',
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'
    ),
    (
        'c3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        'Accessories',
        'accessories',
        'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=400&fit=crop'
    ),
    (
        'c4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
        'Equipments',
        'equipments',
        'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=400&h=400&fit=crop'
    );
-- =====================================================
-- BRANDS
-- =====================================================
INSERT INTO public.brands (id, name, logo_url)
VALUES (
        'b1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        '910NINETEN',
        'https://via.placeholder.com/100x50/333/fff?text=910'
    ),
    (
        'b2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'MILLS',
        'https://via.placeholder.com/100x50/e11/fff?text=MILLS'
    ),
    (
        'b3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        'ASICS',
        'https://via.placeholder.com/100x50/00a/fff?text=ASICS'
    ),
    (
        'b4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
        'ORTUSEIGHT',
        'https://via.placeholder.com/100x50/f50/fff?text=ORTU'
    ),
    (
        'b5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'SPECS',
        'https://via.placeholder.com/100x50/0a0/fff?text=SPECS'
    );
-- =====================================================
-- PRODUCTS
-- =====================================================
INSERT INTO public.products (
        id,
        name,
        slug,
        description,
        price,
        original_price,
        discount_percentage,
        category_id,
        brand_id,
        images,
        avg_rating,
        review_count,
        is_new_arrival,
        is_top_selling
    )
VALUES -- Product 1: LIGHTSPEED REBORN MET (Brand: 910NINETEN, Category: Footwares)
    (
        'f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'LIGHTSPEED REBORN MET',
        'lightspeed-reborn-met',
        'Lightweight running shoe featuring breathable mesh and a lime-tinted chunky sole for maximum energy and comfort. Perfect for daily training and casual wear.',
        450000,
        NULL,
        NULL,
        'c2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'b1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        ARRAY ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop'],
        4.5,
        45,
        true,
        true
    ),
    -- Product 2: KIZUNA (Brand: MILLS, Category: Footwares)
    (
        'f2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'KIZUNA',
        'kizuna',
        'Premium futsal shoes with excellent grip and support for indoor play. Features non-marking rubber outsole and cushioned insole for all-day comfort.',
        490000,
        690000,
        29,
        'c2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'b2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        ARRAY ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&h=600&fit=crop'],
        3.5,
        32,
        true,
        true
    ),
    -- Product 3: LUNATIC ALPHA (Brand: ASICS, Category: Footwares)
    (
        'f3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        'LUNATIC ALPHA',
        'lunatic-alpha',
        'High-performance running shoes designed for speed and durability. Lightweight construction with responsive cushioning technology.',
        290000,
        390000,
        26,
        'c2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'b3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        ARRAY ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1584735175315-9d5df23be3c0?w=600&h=600&fit=crop'],
        4.5,
        28,
        true,
        true
    ),
    -- Product 4: CATALYST VOYAGE FG (Brand: ORTUSEIGHT, Category: Footwares)
    (
        'f4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
        'CATALYST VOYAGE FG',
        'catalyst-voyage-fg',
        'Professional football boots with firm ground studs for optimal traction. Synthetic upper provides excellent ball control and durability.',
        290000,
        NULL,
        NULL,
        'c2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'b4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
        ARRAY ['https://images.unsplash.com/photo-1511886929837-354d827aae26?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&h=600&fit=crop'],
        4.5,
        55,
        true,
        false
    ),
    -- Product 5: SPSUNE79 - BEAT FLOW (Brand: SPECS, Category: Footwares)
    (
        'f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'SPSUNE79 - BEAT FLOW',
        'spsune79-beat-flow',
        'Lightweight running shoe featuring breathable mesh and a lime-tinted chunky sole for maximum energy and comfort. Signature Specs cushioning technology.',
        409000,
        459000,
        10,
        'c2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'b5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        ARRAY ['https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=600&fit=crop'],
        4.5,
        451,
        false,
        true
    ),
    -- Product 6: FLOW BEAT (Brand: SPECS, Category: Footwares)
    (
        'f6f7a8b9-c0d1-4e2f-3a4b-5c6d7e8f9a0b',
        'FLOW BEAT',
        'flow-beat',
        'Comfortable everyday training shoes with responsive cushioning. Perfect for gym workouts and casual wear.',
        450000,
        NULL,
        NULL,
        'c2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'b5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        ARRAY ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop'],
        4.0,
        20,
        false,
        false
    ),
    -- Product 7: VELOCITY PRO (Brand: ASICS, Category: Footwares)
    (
        'f7a8b9c0-d1e2-4f3a-4b5c-6d7e8f9a0b1c',
        'VELOCITY PRO',
        'velocity-pro',
        'Professional grade running shoes with advanced energy return technology. Ideal for marathon training and competitive running.',
        599000,
        799000,
        25,
        'c2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'b3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        ARRAY ['https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&h=600&fit=crop'],
        4.8,
        89,
        true,
        true
    ),
    -- Product 8: STRIKER ELITE (Brand: ORTUSEIGHT, Category: Footwares)
    (
        'f8b9c0d1-e2f3-4a4b-5c6d-7e8f9a0b1c2d',
        'STRIKER ELITE',
        'striker-elite',
        'Top-tier football boots designed for strikers. Precision engineered for powerful shots and quick movements.',
        750000,
        950000,
        21,
        'c2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'b4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
        ARRAY ['https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=600&h=600&fit=crop'],
        4.7,
        67,
        true,
        false
    ),
    -- Product 9: TRAINING JERSEY HOME (Brand: MILLS, Category: Jerseys)
    (
        'f9c0d1e2-f3a4-4b5c-6d7e-8f9a0b1c2d3e',
        'TRAINING JERSEY HOME',
        'training-jersey-home',
        'Breathable training jersey with moisture-wicking fabric. Official team design with premium quality materials.',
        350000,
        450000,
        22,
        'c1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'b2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        ARRAY ['https://images.unsplash.com/photo-1580087256394-dc596e1c8f4f?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1594412978907-54a7b79e1a6e?w=600&h=600&fit=crop'],
        4.3,
        34,
        false,
        true
    ),
    -- Product 10: SPORTS BAG PRO (Brand: SPECS, Category: Accessories)
    (
        'f0d1e2f3-a4b5-4c6d-7e8f-9a0b1c2d3e4f',
        'SPORTS BAG PRO',
        'sports-bag-pro',
        'Large capacity sports bag with multiple compartments. Durable material with water-resistant coating.',
        275000,
        NULL,
        NULL,
        'c3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        'b5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        ARRAY ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&h=600&fit=crop'],
        4.4,
        56,
        false,
        false
    ),
    -- Product 11: TRAINING BALL OFFICIAL (Brand: MILLS, Category: Equipments)
    (
        'f1e2f3a4-b5c6-4d7e-8f9a-0b1c2d3e4f5a',
        'TRAINING BALL OFFICIAL',
        'training-ball-official',
        'Official size 5 training ball with premium hand-stitched panels. FIFA quality approved for professional training.',
        185000,
        225000,
        18,
        'c4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
        'b2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        ARRAY ['https://images.unsplash.com/photo-1614632537190-23e4146777db?w=600&h=600&fit=crop', 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=600&h=600&fit=crop'],
        4.6,
        123,
        true,
        true
    ),
    -- Product 12: COMPRESSION SOCKS PRO (Brand: 910NINETEN, Category: Accessories)
    (
        'f2f3a4b5-c6d7-4e8f-9a0b-1c2d3e4f5a6b',
        'COMPRESSION SOCKS PRO',
        'compression-socks-pro',
        'High-performance compression socks for enhanced blood circulation. Anti-slip grip and moisture management technology.',
        89000,
        NULL,
        NULL,
        'c3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        'b1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        ARRAY ['https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&h=600&fit=crop'],
        4.2,
        78,
        false,
        false
    );
-- =====================================================
-- PRODUCT VARIANTS (referencing correct product IDs)
-- =====================================================
INSERT INTO public.product_variants (product_id, color, color_hex, size, stock)
VALUES -- LIGHTSPEED REBORN MET (f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c)
    (
        'f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'Blue Gradient',
        '#4A90D9',
        36,
        10
    ),
    (
        'f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'Blue Gradient',
        '#4A90D9',
        37,
        15
    ),
    (
        'f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'Blue Gradient',
        '#4A90D9',
        38,
        20
    ),
    (
        'f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'Blue Gradient',
        '#4A90D9',
        39,
        12
    ),
    (
        'f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'Blue Gradient',
        '#4A90D9',
        40,
        8
    ),
    (
        'f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'White/Gold',
        '#FFFFFF',
        38,
        10
    ),
    (
        'f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'White/Gold',
        '#FFFFFF',
        39,
        12
    ),
    (
        'f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
        'White/Gold',
        '#FFFFFF',
        40,
        8
    ),
    -- KIZUNA (f2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d)
    (
        'f2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'Black/Red',
        '#1A1A1A',
        38,
        15
    ),
    (
        'f2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'Black/Red',
        '#1A1A1A',
        39,
        20
    ),
    (
        'f2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'Black/Red',
        '#1A1A1A',
        40,
        18
    ),
    (
        'f2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'Black/Red',
        '#1A1A1A',
        41,
        10
    ),
    (
        'f2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'White/Blue',
        '#FFFFFF',
        39,
        12
    ),
    (
        'f2b3c4d5-e6f7-4a8b-9c0d-1e2f3a4b5c6d',
        'White/Blue',
        '#FFFFFF',
        40,
        10
    ),
    -- LUNATIC ALPHA (f3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e)
    (
        'f3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        'Teal',
        '#20B2AA',
        37,
        25
    ),
    (
        'f3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        'Teal',
        '#20B2AA',
        38,
        30
    ),
    (
        'f3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        'Teal',
        '#20B2AA',
        39,
        22
    ),
    (
        'f3c4d5e6-f7a8-4b9c-0d1e-2f3a4b5c6d7e',
        'Teal',
        '#20B2AA',
        40,
        18
    ),
    -- CATALYST VOYAGE FG (f4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f)
    (
        'f4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
        'Orange/Black',
        '#FF6B35',
        38,
        12
    ),
    (
        'f4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
        'Orange/Black',
        '#FF6B35',
        39,
        15
    ),
    (
        'f4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
        'Orange/Black',
        '#FF6B35',
        40,
        10
    ),
    (
        'f4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
        'Orange/Black',
        '#FF6B35',
        41,
        8
    ),
    -- SPSUNE79 - BEAT FLOW (f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a)
    (
        'f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'Orbital Mint (White)',
        '#98FF98',
        36,
        20
    ),
    (
        'f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'Orbital Mint (White)',
        '#98FF98',
        37,
        25
    ),
    (
        'f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'Orbital Mint (White)',
        '#98FF98',
        38,
        30
    ),
    (
        'f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'Orbital Mint (White)',
        '#98FF98',
        39,
        28
    ),
    (
        'f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'Orbital Mint (White)',
        '#98FF98',
        40,
        15
    ),
    (
        'f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'Orbital Mint (White)',
        '#98FF98',
        41,
        10
    ),
    (
        'f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'Dark Moon (Black)',
        '#1A1A1A',
        38,
        20
    ),
    (
        'f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'Dark Moon (Black)',
        '#1A1A1A',
        39,
        18
    ),
    (
        'f5e6f7a8-b9c0-4d1e-2f3a-4b5c6d7e8f9a',
        'Dark Moon (Black)',
        '#1A1A1A',
        40,
        12
    ),
    -- FLOW BEAT (f6f7a8b9-c0d1-4e2f-3a4b-5c6d7e8f9a0b)
    (
        'f6f7a8b9-c0d1-4e2f-3a4b-5c6d7e8f9a0b',
        'Red',
        '#DC143C',
        38,
        10
    ),
    (
        'f6f7a8b9-c0d1-4e2f-3a4b-5c6d7e8f9a0b',
        'Red',
        '#DC143C',
        39,
        12
    ),
    (
        'f6f7a8b9-c0d1-4e2f-3a4b-5c6d7e8f9a0b',
        'Red',
        '#DC143C',
        40,
        8
    ),
    -- VELOCITY PRO (f7a8b9c0-d1e2-4f3a-4b5c-6d7e8f9a0b1c)
    (
        'f7a8b9c0-d1e2-4f3a-4b5c-6d7e8f9a0b1c',
        'Neon Green',
        '#39FF14',
        38,
        15
    ),
    (
        'f7a8b9c0-d1e2-4f3a-4b5c-6d7e8f9a0b1c',
        'Neon Green',
        '#39FF14',
        39,
        20
    ),
    (
        'f7a8b9c0-d1e2-4f3a-4b5c-6d7e8f9a0b1c',
        'Neon Green',
        '#39FF14',
        40,
        18
    ),
    (
        'f7a8b9c0-d1e2-4f3a-4b5c-6d7e8f9a0b1c',
        'Neon Green',
        '#39FF14',
        41,
        12
    ),
    (
        'f7a8b9c0-d1e2-4f3a-4b5c-6d7e8f9a0b1c',
        'Carbon Black',
        '#2F2F2F',
        39,
        15
    ),
    (
        'f7a8b9c0-d1e2-4f3a-4b5c-6d7e8f9a0b1c',
        'Carbon Black',
        '#2F2F2F',
        40,
        18
    ),
    -- STRIKER ELITE (f8b9c0d1-e2f3-4a4b-5c6d-7e8f9a0b1c2d)
    (
        'f8b9c0d1-e2f3-4a4b-5c6d-7e8f9a0b1c2d',
        'Gold/Black',
        '#FFD700',
        39,
        10
    ),
    (
        'f8b9c0d1-e2f3-4a4b-5c6d-7e8f9a0b1c2d',
        'Gold/Black',
        '#FFD700',
        40,
        12
    ),
    (
        'f8b9c0d1-e2f3-4a4b-5c6d-7e8f9a0b1c2d',
        'Gold/Black',
        '#FFD700',
        41,
        8
    ),
    (
        'f8b9c0d1-e2f3-4a4b-5c6d-7e8f9a0b1c2d',
        'Gold/Black',
        '#FFD700',
        42,
        6
    ),
    -- TRAINING JERSEY HOME (f9c0d1e2-f3a4-4b5c-6d7e-8f9a0b1c2d3e) - Sizes: S=36, M=38, L=40, XL=42
    (
        'f9c0d1e2-f3a4-4b5c-6d7e-8f9a0b1c2d3e',
        'Red/White',
        '#FF0000',
        36,
        30
    ),
    (
        'f9c0d1e2-f3a4-4b5c-6d7e-8f9a0b1c2d3e',
        'Red/White',
        '#FF0000',
        38,
        45
    ),
    (
        'f9c0d1e2-f3a4-4b5c-6d7e-8f9a0b1c2d3e',
        'Red/White',
        '#FF0000',
        40,
        35
    ),
    (
        'f9c0d1e2-f3a4-4b5c-6d7e-8f9a0b1c2d3e',
        'Red/White',
        '#FF0000',
        42,
        20
    ),
    -- SPORTS BAG PRO (f0d1e2f3-a4b5-4c6d-7e8f-9a0b1c2d3e4f) - One size = 0
    (
        'f0d1e2f3-a4b5-4c6d-7e8f-9a0b1c2d3e4f',
        'Black',
        '#000000',
        0,
        50
    ),
    (
        'f0d1e2f3-a4b5-4c6d-7e8f-9a0b1c2d3e4f',
        'Navy Blue',
        '#000080',
        0,
        30
    ),
    -- TRAINING BALL OFFICIAL (f1e2f3a4-b5c6-4d7e-8f9a-0b1c2d3e4f5a) - Size 5 ball
    (
        'f1e2f3a4-b5c6-4d7e-8f9a-0b1c2d3e4f5a',
        'White/Black',
        '#FFFFFF',
        5,
        100
    ),
    (
        'f1e2f3a4-b5c6-4d7e-8f9a-0b1c2d3e4f5a',
        'Orange/Yellow',
        '#FFA500',
        5,
        60
    ),
    -- COMPRESSION SOCKS PRO (f2f3a4b5-c6d7-4e8f-9a0b-1c2d3e4f5a6b) - Sizes: S=36, M=38, L=40
    (
        'f2f3a4b5-c6d7-4e8f-9a0b-1c2d3e4f5a6b',
        'Black',
        '#000000',
        36,
        100
    ),
    (
        'f2f3a4b5-c6d7-4e8f-9a0b-1c2d3e4f5a6b',
        'Black',
        '#000000',
        38,
        150
    ),
    (
        'f2f3a4b5-c6d7-4e8f-9a0b-1c2d3e4f5a6b',
        'Black',
        '#000000',
        40,
        80
    ),
    (
        'f2f3a4b5-c6d7-4e8f-9a0b-1c2d3e4f5a6b',
        'White',
        '#FFFFFF',
        38,
        80
    ),
    (
        'f2f3a4b5-c6d7-4e8f-9a0b-1c2d3e4f5a6b',
        'White',
        '#FFFFFF',
        40,
        60
    );
-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================
SELECT 'Seed data inserted successfully!' as message,
    (
        SELECT COUNT(*)
        FROM public.categories
    ) as categories_count,
    (
        SELECT COUNT(*)
        FROM public.brands
    ) as brands_count,
    (
        SELECT COUNT(*)
        FROM public.products
    ) as products_count,
    (
        SELECT COUNT(*)
        FROM public.product_variants
    ) as variants_count;