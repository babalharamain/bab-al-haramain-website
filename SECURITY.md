# Bab Al Haramain — 20-point security checklist audit (2027-01-01)

Static site on Cloudflare Pages: no login, no database, no
backend/API, booking is a WhatsApp deep link. Audited against
the 20-point pre-deployment checklist video (1DvmNozU4X) and
the SQL-injection video (1AMLNDqEeG).

Injection/input: 1 SQL injection — N/A, no SQL/database.
2 XSS — PASS: user text is stripped of markup/control chars
and length-capped (cleanText), never inserted via innerHTML
(innerHTML only renders static vehicle/route data), WhatsApp
text is encodeURIComponent-encoded, CSP script-src 'self'.
3 CSRF — N/A, no login/session/state-changing server form.
4 File uploads — N/A, none. 5 SSRF — N/A, no server fetches.

Auth/access: 6 BOLA, 8 password hashing, 10 server-side
permissions, 11 RLS — N/A, no accounts/database.
7 Rate limiting — no server endpoint to limit; Cloudflare
edge rules only if abuse appears. 9 MFA + 15 default
credentials — account-level (GitHub/Cloudflare), owner step.

Secrets/tokens: 12 JWT, 13 API secrets — PASS, none in site
code. 14 local storage tokens — PASS: storage holds only
language, favourite vehicle ids (validated against the known
list since 2027-01-01) and a compact-rates flag.

Config/hygiene: 16 CORS — N/A, no API. 17 Webhook signatures
— N/A, no webhooks. 18 Source maps — PASS, none shipped.
19 Sensitive data in logs — PASS, no console logging or
analytics collecting booking data. 20 Dependencies — PASS,
no third-party JS libraries/CDN scripts; only Google Fonts
styles/fonts allowed by CSP.

Also live since 2027-01-01: _headers with CSP, HSTS,
nosniff, frame-ancestors 'none', Referrer-Policy no-referrer,
Permissions-Policy denying camera/mic/location/payment.

If a booking backend/login/database is ever added, the full
20-point list applies before deploy (parameterized queries,
hashed passwords, MFA, server-side permissions, RLS,
rate limiting, webhook signatures, tight CORS).
