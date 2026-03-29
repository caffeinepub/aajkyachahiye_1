# AajKyaChahiye

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Customer demand submission form (name, phone, city=Ludhiana readonly, service dropdown, details textarea) that sends WhatsApp message and stores in backend
- Live demand stats card showing today's per-service counts as badge pills
- Worker registration form (name, phone, service, city=Ludhiana readonly) that sends WhatsApp message and stores in backend
- WhatsApp direct contact card with green button
- Admin panel at /admin route — password protected, shows all demands and workers in tables plus demand counts
- Motoko backend: store demands and worker registrations with timestamps; query today's counts by service; list all records

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Generate Motoko backend with:
   - `submitDemand(name, phone, service, details)` — stores with timestamp
   - `registerWorker(name, phone, service)` — stores with timestamp
   - `getTodayDemandCounts()` — returns per-service counts filtered to today
   - `getAllDemands()` — admin: all demands
   - `getAllWorkers()` — admin: all workers
2. Frontend pages:
   - `/` — main page with 4 cards: demand form, live stats, worker registration, WhatsApp contact
   - `/admin` — password-protected admin panel with tables
3. WhatsApp integration via `window.open('https://wa.me/917804873508?text=...')`
4. Admin password check client-side (simple, no auth canister needed)
