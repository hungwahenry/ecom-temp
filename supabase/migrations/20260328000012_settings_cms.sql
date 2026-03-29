-- ============================================================
-- CMS Settings: General, Branding, Theme, Homepage, SEO, Social, Shipping
-- ============================================================

-- Store general
insert into settings (key, value) values
  ('store_name',        'My Store'),
  ('store_tagline',     ''),
  ('store_description', ''),
  ('store_email',       ''),
  ('store_phone',       ''),
  ('store_address',     ''),
  ('store_timezone',    'America/New_York')
on conflict (key) do nothing;

-- Branding
insert into settings (key, value) values
  ('brand_logo_path',       null),
  ('brand_favicon_path',    null),
  ('brand_primary_color',   '#000000'),
  ('brand_secondary_color', '#ffffff')
on conflict (key) do nothing;

-- Theme
insert into settings (key, value) values
  ('theme_font',          'inter'),
  ('theme_border_radius', 'rounded'),
  ('theme_dark_mode',     'system')
on conflict (key) do nothing;

-- Homepage sections (JSON content blobs)
insert into settings (key, value) values
  ('home_hero',        '{"badge":"New Season Drop","heading":"Wear Your Story.","subheading":"Premium streetwear crafted for those who move different. Limited drops. No restocks.","ctaPrimaryText":"Shop Now","ctaPrimaryUrl":"/products","ctaSecondaryText":"Explore Collections","ctaSecondaryUrl":"/collections","bgText":"STYLE","imagePath":null}'),
  ('home_marquee',     '{"brands":["NIKE","ADIDAS","SUPREME","PALACE","CARHARTT","STÜSSY","KITH","OFF-WHITE"]}'),
  ('home_featured',    '{"label":"Just Dropped","heading":"New Arrivals","limit":4,"viewAllText":"View All"}'),
  ('home_collections', '{"label":"Browse by Category","heading":"Collections","limit":4}'),
  ('home_brands',      '{"label":"Partnerships & Collabs","heading":"Our Brands","brands":["NIKE","ADIDAS","SUPREME","PALACE","CARHARTT","STÜSSY","KITH","OFF-WHITE"]}'),
  ('home_cta',         '{"label":"Don''t Miss Out","heading":"Next Drop","subheading":"Coming Soon","body":"Limited quantities. Sign up to get early access to our next exclusive release.","buttonText":"Notify Me","bgText":"DROP"}'),
  ('home_about',       '{"label":"Our Story","heading":"Built From The Streets Up.","paragraph1":"We started in a garage with nothing but a vision: create clothing that speaks to the culture without compromise. Every piece is designed with intention, cut for movement, and built to last.","paragraph2":"No mass production. No fast fashion. Just quality drops that mean something.","linkText":"Read Our Story","linkUrl":"/about","imagePath":null}')
on conflict (key) do nothing;

-- SEO
insert into settings (key, value) values
  ('seo_title_template', '{page} | {store_name}'),
  ('seo_description',    ''),
  ('seo_og_image_path',  null),
  ('seo_ga_id',          null)
on conflict (key) do nothing;

-- Social
insert into settings (key, value) values
  ('social_instagram',  null),
  ('social_facebook',   null),
  ('social_twitter',    null),
  ('social_tiktok',     null),
  ('social_youtube',    null),
  ('social_pinterest',  null)
on conflict (key) do nothing;

-- Shipping
insert into settings (key, value) values
  ('shipping_free_threshold', null),
  ('shipping_flat_rate',      '0'),
  ('tax_rate',                '0')
on conflict (key) do nothing;
