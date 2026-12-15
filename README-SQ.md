# FRESH TV – Versioni 1.0

Ky është një **starter i aplikueshëm** për platformën FRESH TV: regjistrim i hapur për reseller-a, hyrje, dashboard, bilanc kredish, histori dhe shtim kredish vetëm nga administratori.

> E rëndësishme: Ky version nuk kryen aktivizime reale IPTV ose Smart TV. Për këtë nevojitet API zyrtare dhe autorizim nga ofruesit. Nuk përfshihet importim apo shpërndarje e përmbajtjes pa të drejta.

## 1. Kërkesat

- Node.js 20+
- Llogari Supabase
- Terminal (Windows PowerShell, macOS ose Linux)

## 2. Krijo databazën

1. Krijo projekt në https://supabase.com
2. Hap **SQL Editor**.
3. Kopjo dhe ekzekuto të gjithë `supabase/schema.sql`.
4. Te Authentication → URL Configuration vendos URL lokale `http://localhost:3000` dhe URL-në e domain-it kur të publikosh.

## 3. Konfiguro aplikacionin

1. Kopjo `.env.example` në `.env.local`.
2. Vendos `Project URL` dhe `anon/public key` nga Supabase → Project Settings → API.
3. Mos vendos kurrë `service_role` key në browser ose në variabla `NEXT_PUBLIC`.

## 4. Nisja lokale

```bash
npm install
npm run dev
```

Hap http://localhost:3000

## 5. Krijo administratorin

1. Regjistro llogarinë tënde nga `/signup`.
2. Konfirmo email-in nëse Supabase kërkon verifikim.
3. Në Supabase SQL Editor ekzekuto komandën më poshtë, duke zëvendësuar email-in:

```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'EMAILI_YT');
```

Mos e lër këtë hap pa e kryer: regjistrimet e reja janë gjithmonë reseller dhe nuk mund ta zgjedhin vetë rolin admin.

## 6. Çfarë funksionon tani

- Regjistrimi i hapur për reseller.
- Login/logout.
- Profil me rol reseller/admin.
- Bilanc fillestar 0 kredi.
- Leximi i historikut të kredive.
- Shtimi dhe lista e klientëve.
- Regjistrimi i veprimeve testuese për App/IPTV (pa aktivizim real).
- Shtimi i kredive nga administratori me RPC atomike.
- Ndërfaqe shqip/anglisht (butoni SQ/EN).
- RLS për ndarjen e të dhënave mes reseller-ave.

## 7. Çfarë është ende për t'u ndërtuar

- Redaktimi/fshirja e klientëve dhe menaxhimi i plotë i abonimeve.
- Formularët e porosive/abonimeve dhe aktivizimeve.
- Integrimi me API zyrtare të aplikacionit dhe ofruesit IPTV.
- Pagesat online, faturimi dhe njoftimet.
- Testet automatike, auditimi i sigurisë dhe konfigurimi i prodhimit.

## 8. Siguria para publikimit

Ky projekt është MVP/starter, jo sistem i certifikuar për prodhim. Para përdorimit real duhet:
- të aktivizohet email confirmation dhe politika e fortë e fjalëkalimit;
- të konfigurohet MFA për administratorin;
- të shtohen rate limits dhe monitorimi;
- të bëhet testim i RLS dhe penetration/security review;
- të mos ruhen password-et IPTV në tekst të thjeshtë;
- të përdoret HTTPS dhe backup i testuar;
- të rishikohen politikat e privatësisë dhe kushtet e shërbimit.

## Struktura

```text
src/
  app/
    api/admin/credits/route.ts
    dashboard/page.tsx
    dashboard/ui.tsx
    login/page.tsx
    signup/page.tsx
  lib/
    i18n.ts
    supabase/client.ts
    supabase/server.ts
  middleware.ts
supabase/
  schema.sql
```
