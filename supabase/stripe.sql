-- The Wine Goat — pagamenti Stripe (sito) → public.purchases
-- Si esegue una volta in Supabase → SQL Editor. Si può rieseguire: non duplica e non cancella niente.
-- Serve alla funzione supabase/functions/stripe-webhook, che riceve da Stripe pagamenti e rimborsi.
--
-- Cosa aggiunge:
--   1. purchases.email: l'e-mail usata al pagamento, per chi paga prima di creare l'account;
--   2. twg_stripe_record_purchase(): registra un pagamento (una riga per pagamento, mai doppia) e
--      che cosa sblocca (purchases.scope: Livello 2, Livello 3 o tutti i livelli);
--   3. twg_stripe_mark_refunded(): chiude l'accesso quando il pagamento è rimborsato;
--   4. il collegamento automatico: quando qualcuno crea e conferma l'account con la stessa e-mail del
--      pagamento, l'acquisto in attesa diventa suo;
--   5. twg_claim_purchase(): chi ha appena pagato trova l'accesso aperto sul dispositivo, senza dover
--      creare un account. La prova è il numero della sessione di pagamento, che Stripe riporta all'app.
-- Solo twg_claim_purchase() si può chiamare dall'app; tutte le altre solo dal server.

-- 1. E-mail del pagamento ---------------------------------------------------------------------------------
alter table public.purchases add column if not exists email text;
create index if not exists purchases_email_unlinked_idx
  on public.purchases (lower(email)) where user_id is null;

-- 2. Registrare un pagamento ------------------------------------------------------------------------------
-- p_user_id: l'account che ha avviato l'acquisto (l'app lo passa a Stripe); può mancare.
-- Se manca o non esiste, si cerca l'account con la stessa e-mail già confermata; altrimenti la riga
-- resta in attesa (user_id vuoto) finché quell'account non viene creato.
-- p_scope: che cosa sblocca l'acquisto. 'l2' = Livello 2, 'l3' = Livello 3, 'all' = tutti i livelli.
-- Nella tabella, scope vuoto vale come 'all' (accessi concessi a mano, acquisti dagli store delle app).
-- p_session: la sessione di pagamento di Stripe (cs_…), per aprire l'accesso al ritorno dal pagamento (punto 5).
alter table public.purchases add column if not exists scope text;
alter table public.purchases add column if not exists checkout_session text;
alter table public.purchases add column if not exists claims integer not null default 0;
create unique index if not exists purchases_checkout_session_idx
  on public.purchases (checkout_session) where checkout_session is not null;
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'purchases_scope_check' and conrelid = 'public.purchases'::regclass) then
    alter table public.purchases add constraint purchases_scope_check
      check (scope is null or scope in ('all', 'l2', 'l3'));
  end if;
end $$;

create or replace function public.twg_stripe_record_purchase(
  p_external_id text,
  p_user_id     uuid,
  p_email       text,
  p_paid_at     timestamptz,
  p_days        integer,
  p_note        text,
  p_scope       text,
  p_session     text
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid   uuid;
  v_sess  text := case when p_session ~ '^cs_[A-Za-z0-9_]{10,250}$' then p_session end;
  v_email text := nullif(lower(btrim(coalesce(p_email, ''))), '');
  v_paid  timestamptz := coalesce(p_paid_at, now());
  v_days  integer := coalesce(p_days, 365);
  v_scope text := coalesce(nullif(btrim(coalesce(p_scope, '')), ''), 'all');
  v_row   public.purchases%rowtype;
begin
  if p_external_id is null or p_external_id !~ '^stripe:[A-Za-z0-9_]{6,200}$' then
    raise exception 'invalid external id';
  end if;
  if v_days < 1 or v_days > 3660 then
    raise exception 'invalid number of days';
  end if;
  if v_scope not in ('all', 'l2', 'l3') then
    raise exception 'invalid scope';
  end if;

  if p_user_id is not null then
    select u.id into v_uid from auth.users u where u.id = p_user_id;
  end if;
  if v_uid is null and v_email is not null then
    select u.id into v_uid from auth.users u
     where lower(u.email) = v_email and u.email_confirmed_at is not null
     order by u.created_at limit 1;
  end if;

  insert into public.purchases as p (user_id, expires_at, refunded, source, external_id, note, email, scope, checkout_session)
  values (v_uid, v_paid + make_interval(days => v_days), false, 'stripe', p_external_id,
          nullif(left(coalesce(p_note, ''), 500), ''), v_email, v_scope, v_sess)
  on conflict (external_id) do update
    set user_id = coalesce(p.user_id, excluded.user_id),
        email   = coalesce(p.email, excluded.email),
        checkout_session = coalesce(p.checkout_session, excluded.checkout_session)
  returning p.* into v_row;

  return jsonb_build_object('id', v_row.id, 'linked', v_row.user_id is not null,
                            'expires_at', v_row.expires_at, 'refunded', v_row.refunded, 'scope', v_row.scope);
end $$;

-- Le versioni precedenti della funzione restano e chiamano quella nuova: quella senza sessione di pagamento
-- (sette argomenti) e la prima, senza livello (sei argomenti, tutti i livelli).
-- La funzione stripe-webhook indica sempre livello e sessione, quindi usa quella a otto argomenti.
create or replace function public.twg_stripe_record_purchase(
  p_external_id text,
  p_user_id     uuid,
  p_email       text,
  p_paid_at     timestamptz,
  p_days        integer,
  p_note        text,
  p_scope       text
) returns jsonb
language sql security definer set search_path = '' as $$
  select public.twg_stripe_record_purchase(p_external_id, p_user_id, p_email, p_paid_at, p_days, p_note, p_scope, null::text);
$$;

create or replace function public.twg_stripe_record_purchase(
  p_external_id text,
  p_user_id     uuid,
  p_email       text,
  p_paid_at     timestamptz,
  p_days        integer default 365,
  p_note        text default null
) returns jsonb
language sql security definer set search_path = '' as $$
  select public.twg_stripe_record_purchase(p_external_id, p_user_id, p_email, p_paid_at, p_days, p_note, 'all'::text);
$$;

-- 3. Rimborso: l'accesso si chiude (la riga resta, segnata «rimborsato») ---------------------------------
create or replace function public.twg_stripe_mark_refunded(
  p_external_id text,
  p_note        text default null
) returns integer
language plpgsql security definer set search_path = '' as $$
declare
  v_n integer;
begin
  update public.purchases p
     set refunded = true,
         note = nullif(left(concat_ws(' · ', nullif(p.note, ''), nullif(p_note, '')), 500), '')
   where p.external_id = p_external_id
     and p.source = 'stripe'
     and not coalesce(p.refunded, false);
  get diagnostics v_n = row_count;
  return v_n;
end $$;

-- 4. Collegare gli acquisti in attesa all'account appena creato -------------------------------------------
-- Vale solo con e-mail confermata: nessuno può prendersi l'acquisto di un altro scrivendo la sua e-mail.
-- Qualunque errore qui viene ignorato: la registrazione e l'accesso degli utenti non si bloccano mai.
create or replace function public.twg_link_purchases_to_user()
returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  begin
    if new.email is not null and new.email_confirmed_at is not null then
      update public.purchases p
         set user_id = new.id
       where p.user_id is null
         and p.email is not null
         and lower(p.email) = lower(new.email);
    end if;
  exception when others then
    raise warning 'twg_link_purchases_to_user: %', sqlerrm;
  end;
  return new;
end $$;

drop trigger if exists twg_link_purchases_on_signup on auth.users;
create trigger twg_link_purchases_on_signup
  after insert on auth.users
  for each row when (new.email_confirmed_at is not null)
  execute function public.twg_link_purchases_to_user();

drop trigger if exists twg_link_purchases_on_confirm on auth.users;
create trigger twg_link_purchases_on_confirm
  after update on auth.users
  for each row when (new.email_confirmed_at is not null
                     and (old.email_confirmed_at is null or old.email is distinct from new.email))
  execute function public.twg_link_purchases_to_user();

-- 5. Chi ha appena pagato trova l'accesso aperto -----------------------------------------------------------
-- Dopo il pagamento Stripe riporta all'app con il numero della sessione (…/app/?cs=cs_…#paid). L'app lo passa qui.
--   · Chi è entrato con il suo account: un acquisto ancora senza account diventa suo, anche se pagato con
--     un'altra e-mail.
--   · Chi non ha un account: l'accesso si apre sul dispositivo. Vale tre volte, nelle 48 ore dal pagamento:
--     abbastanza per chi paga dal telefono e studia dal computer, non abbastanza per passarsi il link.
--   · p_check = true: il dispositivo ricontrolla un accesso che ha già (rimborso, scadenza). Non conta e non
--     collega niente.
-- Risposta: {ok:true, scope, expires_at, account} oppure {ok:false, why}. 'pending' = l'avviso di Stripe non è
-- ancora arrivato, l'app riprova tra qualche secondo.
create or replace function public.twg_claim_purchase(
  p_session text,
  p_check   boolean default false
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid   uuid := auth.uid();
  v_check boolean := coalesce(p_check, false);
  v_row   public.purchases%rowtype;
begin
  if p_session is null or p_session !~ '^cs_[A-Za-z0-9_]{10,250}$' then
    return jsonb_build_object('ok', false, 'why', 'invalid');
  end if;
  select p.* into v_row from public.purchases p where p.checkout_session = p_session for update;
  if not found then
    return jsonb_build_object('ok', false, 'why', case when v_check then 'none' else 'pending' end);
  end if;
  if coalesce(v_row.refunded, false) then
    return jsonb_build_object('ok', false, 'why', 'refunded');
  end if;
  if v_row.expires_at <= now() then
    return jsonb_build_object('ok', false, 'why', 'expired');
  end if;

  if v_uid is not null and not v_check and v_row.user_id is null then
    update public.purchases p set user_id = v_uid where p.id = v_row.id;
    v_row.user_id := v_uid;
  end if;
  if v_check or (v_uid is not null and v_row.user_id = v_uid) then
    return jsonb_build_object('ok', true, 'scope', coalesce(v_row.scope, 'all'), 'expires_at', v_row.expires_at,
                              'account', v_uid is not null and v_row.user_id is not distinct from v_uid);
  end if;

  if v_row.claims >= 3 or coalesce(v_row.created_at, now()) < now() - interval '48 hours' then
    return jsonb_build_object('ok', false, 'why', 'used');
  end if;
  update public.purchases p set claims = p.claims + 1 where p.id = v_row.id;
  return jsonb_build_object('ok', true, 'scope', coalesce(v_row.scope, 'all'), 'expires_at', v_row.expires_at, 'account', false);
end $$;

-- 6. Permessi: solo il server, tranne twg_claim_purchase --------------------------------------------------
revoke all on function public.twg_stripe_record_purchase(text, uuid, text, timestamptz, integer, text, text, text)
  from public, anon, authenticated;
revoke all on function public.twg_stripe_record_purchase(text, uuid, text, timestamptz, integer, text, text)
  from public, anon, authenticated;
revoke all on function public.twg_stripe_record_purchase(text, uuid, text, timestamptz, integer, text)
  from public, anon, authenticated;
revoke all on function public.twg_stripe_mark_refunded(text, text) from public, anon, authenticated;
revoke all on function public.twg_link_purchases_to_user() from public, anon, authenticated;
grant execute on function public.twg_stripe_record_purchase(text, uuid, text, timestamptz, integer, text, text, text)
  to service_role;
grant execute on function public.twg_stripe_record_purchase(text, uuid, text, timestamptz, integer, text, text)
  to service_role;
grant execute on function public.twg_stripe_record_purchase(text, uuid, text, timestamptz, integer, text)
  to service_role;
grant execute on function public.twg_stripe_mark_refunded(text, text) to service_role;
revoke all on function public.twg_claim_purchase(text, boolean) from public;
grant execute on function public.twg_claim_purchase(text, boolean) to anon, authenticated, service_role;

notify pgrst, 'reload schema';
