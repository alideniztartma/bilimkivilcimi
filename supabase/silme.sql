-- #BilimKıvılcımı · Öğrencinin kendi adsız kaydını silmesi (Google Play veri silme şartı)
-- Supabase panelinde SQL Editor > New query içine yapıştırıp Run'a basın. kurulum.sql'den sonra çalıştırın.
-- Birden fazla kez çalıştırmak güvenlidir.
-- Cihaz, yalnızca kendi gizli anahtarını bildiği kaydı silebilir. Başkasının kaydına dokunamaz.

create or replace function public.bk_forget(p_uid text, p_token text) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if p_uid is null or p_token is null then return false; end if;
  delete from public.bk_progress
   where uid = p_uid
     and token_hash = encode(sha256(convert_to(p_token, 'UTF8')), 'hex');
  return found;
end $$;

revoke all on function public.bk_forget(text, text) from public;
grant execute on function public.bk_forget(text, text) to anon, authenticated;
