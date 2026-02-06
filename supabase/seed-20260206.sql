-- =====================================================
-- Update Brands and Categories images to use local assets
-- Run this in Supabase SQL Editor
-- =====================================================
-- BRANDS
UPDATE public.brands
SET logo_url = '/images/brands/910.png'
WHERE name ILIKE '%910%';
UPDATE public.brands
SET logo_url = '/images/brands/mills.png'
WHERE name ILIKE '%MILLS%';
UPDATE public.brands
SET logo_url = '/images/brands/asics.png'
WHERE name ILIKE '%ASICS%';
UPDATE public.brands
SET logo_url = '/images/brands/ortuseight.png'
WHERE name ILIKE '%ORTU%';
UPDATE public.brands
SET logo_url = '/images/brands/specs.png'
WHERE name ILIKE '%SPECS%';
-- CATEGORIES
UPDATE public.categories
SET image_url = '/images/categories/jerseys.png'
WHERE slug = 'jerseys';
UPDATE public.categories
SET image_url = '/images/categories/footwears.png'
WHERE slug = 'footwares';
UPDATE public.categories
SET image_url = '/images/categories/accessories.png'
WHERE slug = 'accessories';
UPDATE public.categories
SET image_url = '/images/categories/equipments.png'
WHERE slug = 'equipments';
-- Verify updates
SELECT name,
    logo_url
FROM public.brands;
SELECT name,
    image_url
FROM public.categories;