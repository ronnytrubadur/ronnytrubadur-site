create table public.rt_booking_clicks (clicked_at timestamptz not null default now());
alter table public.rt_booking_clicks enable row level security;
revoke all on public.rt_booking_clicks from public, anon, authenticated;
create index rt_booking_clicks_time on public.rt_booking_clicks(clicked_at);

create function public.rt_record_booking_click() returns void
language sql security definer set search_path = '' as $$
  insert into public.rt_booking_clicks default values;
$$;
revoke all on function public.rt_record_booking_click() from public;
grant execute on function public.rt_record_booking_click() to anon, authenticated;

create function public.rt_booking_clicks_last_week() returns bigint
language plpgsql stable security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.rt_admins where user_id = auth.uid()) then
    raise insufficient_privilege;
  end if;
  return (select count(*) from public.rt_booking_clicks where clicked_at >= now() - interval '168 hours');
end;
$$;
revoke all on function public.rt_booking_clicks_last_week() from public, anon;
grant execute on function public.rt_booking_clicks_last_week() to authenticated;