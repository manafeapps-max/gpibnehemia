-- Allow super and sekretariat roles to delete posts and devotionals

create policy "posts_delete" on public.posts
  for delete to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat'));

create policy "devotionals_delete" on public.devotionals
  for delete to authenticated
  using (public.current_admin_role() in ('super', 'sekretariat'));

