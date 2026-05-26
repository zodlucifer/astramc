
alter function public.tg_set_updated_at() set search_path = public;

drop policy if exists "Public reads evidence" on storage.objects;
create policy "Users read own evidence"
  on storage.objects for select
  using (
    bucket_id = 'report-evidence'
    and (auth.uid()::text = (storage.foldername(name))[1] or public.has_role(auth.uid(),'admin'))
  );
