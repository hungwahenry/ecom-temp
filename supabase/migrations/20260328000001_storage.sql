-- ============================================================
-- Storage bucket: images
-- Folder conventions:
--   collections/{collection_id}/
--   products/{product_id}/
-- ============================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'images',
  'images',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
);

-- Authenticated users can upload
create policy "images: authenticated can upload"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'images');

-- Authenticated users can replace / update metadata
create policy "images: authenticated can update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'images');

-- Authenticated users can delete
create policy "images: authenticated can delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'images');

-- Public read (images are served publicly via CDN URL)
create policy "images: public can read"
  on storage.objects for select
  to public
  using (bucket_id = 'images');
