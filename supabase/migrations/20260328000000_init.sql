-- ============================================================
-- Shared trigger function: auto-update updated_at on any table
-- ============================================================
create or replace function update_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
