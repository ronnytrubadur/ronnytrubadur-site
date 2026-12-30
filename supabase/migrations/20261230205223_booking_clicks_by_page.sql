-- Behold eldre klikk og eksisterende RPC-er for nettlesere med eldre skript.
alter table public.rt_booking_clicks
  add column source_page text
  constraint rt_booking_clicks_known_page check (source_page in (
    '/',
    '/afterski/',
    '/firmafest/',
    '/repertoar/',
    '/spillejobber/',
    '/spillejobber/lerkendal-2026/',
    '/minnekort/',
    '/anmeldelser/les/',
    '/anmeldelser/'
  ));

-- PostgREST velger varianten med p_page. {} bruker fortsatt funksjonen uten parametere.
create function public.rt_record_booking_click(p_page text) returns void
language sql security definer set search_path = '' as $$
  insert into public.rt_booking_clicks (source_page) values (p_page);
$$;
revoke all on function public.rt_record_booking_click(text) from public;
grant execute on function public.rt_record_booking_click(text) to anon, authenticated;

-- Samme adminvilkår og rullerende periode som rt_booking_clicks_last_week().
create function public.rt_booking_clicks_by_page()
returns table (source_page text, last_week bigint, total bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.rt_admins where user_id = auth.uid()) then
    raise insufficient_privilege;
  end if;
  return query
    select b.source_page,
           count(*) filter (where b.clicked_at >= now() - interval '168 hours'),
           count(*)
    from public.rt_booking_clicks as b
    group by b.source_page;
end;
$$;
revoke all on function public.rt_booking_clicks_by_page() from public, anon;
grant execute on function public.rt_booking_clicks_by_page() to authenticated;

notify pgrst, 'reload schema';
