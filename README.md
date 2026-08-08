# Hostd website

A single-page marketing site built with Next.js 16 (App Router), with all copy
and images editable through Sanity Studio at `/studio`.

There is **no recurring cost**. Sanity's free plan covers this site with a large
margin, and nothing here is tied to a particular host — it runs the same on
Render, Netlify, Vercel, Hostinger, or a plain VPS.

```
npm install
cp .env.example .env.local   # fill in the values, see "Setting up Sanity"
npm run dev                  # site on /, editor on /studio
```

The site runs without Sanity configured — it falls back to its built-in copy in
`sanity/seedContent.ts`, so a fresh clone works before any setup.

---

## For the client: editing the site

Go to **`/studio`** (e.g. `https://hostd.ph/studio`) and sign in. There are two
tabs along the top:

**Edit & preview** — the one to use day to day. The site appears on the right,
the fields on the left. Click any text on the page and the matching field opens,
so you never have to guess which box controls what. Edits show up in the preview
as you make them.

**All content** — the same fields as a plain list, for when you know exactly
what you are looking for. Two items:

- **Homepage** — everything on the page, in tabs that follow the page top to
  bottom: Hero, The problem, Platform, Story, Philippines, Call to action, Demo
  form.
- **Site Settings** — the header, the footer, and what Google and social media
  show when the site is shared.

Edit any field, then press **Publish** at the bottom. The live site updates
within a few seconds. Nothing is visible to the public until you publish, so it
is safe to leave a draft half-finished and come back to it — the preview shows
your unpublished work, the real site does not.

A few things worth knowing:

- **Headings** are split into "First line", "Second line", and "Highlighted
  phrase". The highlighted phrase is the part shown in italic orange — type it
  exactly as it appears in one of the lines above.
- **Lists** (features, navigation, checklists) can be reordered by dragging, and
  items added or removed with the buttons underneath. Feature numbers (01, 02,
  …) renumber themselves.
- **Images** are optional. The hero dashboard and the island illustration are
  drawn in code; upload an image to either and it replaces the illustration,
  delete the image and the illustration comes back.
- **Demo requests** arrive by email at the address in Site Settings → Footer →
  Contact email. Change that field and future requests go somewhere else.
- You cannot delete the Homepage or Site Settings by accident — those actions
  have been removed.

---

## Setting up Sanity

Everything here happens on **sanity.io/manage**, not in this repo. The Studio
itself needs no setup — it is already built into the app at `/studio`. What the
steps below do is give it a project to talk to, and permission to talk.

This project is `cgiriwwk`, so the links go straight there:

- **API settings** — <https://www.sanity.io/manage/project/cgiriwwk/api>
- **Members** — <https://www.sanity.io/manage/project/cgiriwwk/members>

### Checklist

| # | Step | Without it |
| --- | --- | --- |
| 1 | Dataset `production` exists | Nothing loads |
| 2 | `SANITY_API_WRITE_TOKEN` (Editor) | `npm run seed` fails |
| 3 | Seed the dataset | Studio shows empty fields |
| 4 | `SANITY_API_READ_TOKEN` (Viewer) | **"Unable to connect to visual editing"** |
| 5 | CORS origin + **Allow credentials** | **"Unable to connect to visual editing"** |
| 6 | Invite the client | They cannot sign in |

Steps 4 and 5 are the two that cause the visual-editing error. Everything else
works fine without them.

### 1. Dataset

API settings → **Datasets**. There should be one called `production`, with
visibility **Public**. Public is the only option on the free plan — see
[Demo request emails](#demo-request-emails) for why that matters.

### 2 & 4. Two API tokens

API settings → **Tokens** → **Add API token**. Create *two*, because they do
different jobs and one should never reach production:

| Label | Permission | Env variable | Used by |
| --- | --- | --- | --- |
| `seed` | **Editor** | `SANITY_API_WRITE_TOKEN` | `npm run seed`, locally only |
| `preview` | **Viewer** | `SANITY_API_READ_TOKEN` | The Studio's preview pane |

The token is shown **once**, when you create it. Copy it straight into
`.env.local`:

```
SANITY_API_READ_TOKEN=sk...
```

Then restart `npm run dev` — env changes are not hot-reloaded.

> Why a token at all? Drafts are private even in a public dataset. The preview
> pane shows unpublished work, so it has to authenticate. The public site does
> not, and never uses either token.

### 3. Seed the dataset

```
npm run seed            # creates the documents if they are missing
npm run seed -- --force # overwrites whatever is there
```

### 5. CORS origins

API settings → **CORS origins** → **Add CORS origin**. Add one row per URL the
Studio is served from, and tick **Allow credentials** on each:

| Origin | When |
| --- | --- |
| `http://localhost:3000` | Local development |
| `https://your-site.com` | Production |

**Allow credentials must be ticked.** Without it the browser strips the session
cookie, the preview iframe cannot authenticate, and the Studio reports "Unable
to connect to visual editing" — with no clue that CORS is the cause. An origin
is an exact scheme + host + port match, so `http://localhost:3000` does not
cover `http://localhost:3001`.

### 6. Invite the client

Members → **Invite members** → their email, role **Administrator**.

> On the free plan the only roles are **Administrator** and **Viewer**. Viewer is
> read-only, so the client has to be an Administrator to edit. The granular
> Editor role needs the paid Growth plan.

### Troubleshooting

| Symptom | Cause |
| --- | --- |
| "Unable to connect to visual editing" | `SANITY_API_READ_TOKEN` missing, or **Allow credentials** not ticked. The pane itself says "Preview needs one more setting" when it is the token. |
| Preview pane blank or stuck loading | CORS origin missing for the exact URL, including port |
| Studio says "Sanity is not configured yet" | `NEXT_PUBLIC_SANITY_PROJECT_ID` not set, or the server was not restarted |
| Studio loads but every field is empty | Dataset not seeded — run `npm run seed` |
| Edits publish but the site does not change | Webhook not set up; changes still appear within the hour |
| `Unauthorized` from `npm run seed` | `SANITY_API_WRITE_TOKEN` is a Viewer token — it needs **Editor** |
| Studio shows "Missing keys" on a list | Seeded before the `_key` fix — click **Add missing keys** in the Studio, or re-run `npm run seed -- --force` (this overwrites your edits) |

> Env vars live in `.env.local` for development. `.env` is also read, but
> `.env.local` wins where both define the same key — keep one file to avoid
> confusion. Neither is committed. In production set the variables in your host's
> dashboard instead.

### Instant publishing (optional but recommended)

Without this, published changes still appear within an hour. With it, they
appear in seconds.

1. Pick any long random string and set `SANITY_REVALIDATE_SECRET` in your host's
   environment.
2. In sanity.io/manage → API → Webhooks, create a webhook:
   - **URL**: `https://your-site.com/api/revalidate`
   - **Dataset**: `production`
   - **Trigger on**: Create, Update, Delete
   - **HTTP method**: POST
   - **Secret**: the same string
3. Use "Send test" to confirm it returns `200`.

---

## Live preview

The Studio's Presentation tool shows the real site beside the fields, with
click-any-text-to-edit. Two things are required:

1. `SANITY_API_READ_TOKEN` — a **Viewer** token from sanity.io/manage → API →
   Tokens. Drafts are not public even in a public dataset, so the preview cannot
   read them without it.
2. **Allow credentials** ticked on the CORS origin in sanity.io/manage → API.

> **Seeing "Unable to connect to visual editing"?** That is the Studio saying the
> preview pane never answered, and the cause is almost always one of the two
> above. The pane itself will tell you which — it renders "Preview needs one more
> setting" when the token is missing. The public site is never affected by
> either; only the preview pane needs them.

**How it is wired, and why it is not the textbook setup.** The standard approach
reads `draftMode()` inside the public page, which forces `/` to be rendered on
every request instead of prerendered. Sanity's fix for that on Next 16 is to
turn on `cacheComponents` and render `<SanityLive>`, but Sanity also
[documents](https://www.sanity.io/docs/help/nextjs-16-sanitylive-status) that
`<SanityLive>` on Next 16 causes a 4–10× jump in API requests. On the free plan
quotas are hard caps that block rather than bill, so that is a way to take the
site down.

So instead:

- `/` never touches draft mode and stays statically prerendered
- `/preview` is a separate dynamic route, gated behind draft mode, that renders
  the **same** `HomePageView` component — the preview cannot drift from the site
- no `<SanityLive>` anywhere, so public traffic costs nothing beyond the page
  itself; the preview refreshes on document changes instead of streaming

`/preview` returns 404 unless the draft-mode cookie is set, and that cookie can
only be issued by `/api/draft-mode/enable`, which verifies Sanity's signature.
Drafts are not reachable without it.

**One thing to know when editing components.** In preview mode Sanity hides the
document id and field path inside every string as invisible characters — that is
what makes click-to-edit work. Harmless in visible text, but it corrupts any
string used as a value rather than displayed. Anything going into an `href`,
`mailto:`, `alt`, or compared against a literal must go through `cleanAttr()`
(`components/clean.ts`) or `stegaClean()`. Miss one and it works fine in
production and breaks only inside the preview pane.

---

## Demo request emails

The form posts to `/api/demo`, which emails the lead and stores nothing.

**Why not store them in Sanity?** The free plan only offers *public* datasets —
anyone who reads the project ID out of the page source could query every
document. A "Demo Requests" list in the Studio would have made every lead's name
and email publicly readable, so leads go to the inbox instead.

Set `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`, and optionally `SMTP_PORT` (587
by default, or 465 for implicit TLS) and `SMTP_FROM`, using the credentials of
the mailbox that should send the notification. Replies go straight back to the
person who filled in the form.

If SMTP is not configured, the route logs the lead to the server console and
returns success in development, but returns a `503` in production so the visitor
sees an error rather than the request being silently dropped.

The form has a hidden honeypot field and a per-IP rate limit of 5 requests per
minute. The limit is in-memory, so it applies per instance.

---

## Deploying

Standard Next.js build. Set these in your host's environment:

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Reading content and serving the Studio |
| `NEXT_PUBLIC_SANITY_DATASET` | Same — `production` |
| `NEXT_PUBLIC_SITE_URL` | Canonical and social-share URLs |
| `SANITY_API_READ_TOKEN` | The Studio's live preview pane |
| `SANITY_REVALIDATE_SECRET` | The publish webhook |
| `SMTP_*` | Demo request emails |

```
npm run build
npm start
```

Content is fetched with a one-hour revalidation window and tagged `sanity`, and
the webhook route calls `revalidateTag` to expire it on publish. That is core
Next.js, so it behaves the same everywhere.

> One caveat: Next's default ISR cache lives on the instance's filesystem. On a
> single instance this is exactly right. If the site is ever scaled out, either
> configure a shared `cacheHandler` or accept that the hourly refresh is what
> keeps instances in step.

---

## How the code is organised

```
app/(site)/         the marketing page, plus /preview for the Studio's
                    preview pane; both render components/home-page.tsx
app/(studio)/       Sanity Studio, with a bare layout so it does not inherit
                    the site's stylesheet — hence two root layouts
app/api/demo/       emails a demo request
app/api/revalidate/ Sanity publish webhook
components/         page components; the three with "use client" are the only
                    interactive parts (header menu, demo modal, module tabs)
sanity/schemaTypes/ what the client sees as fields in the Studio
sanity/lib/         client, queries, image URLs, and the content fetchers
sanity/theme.ts     Studio colours, matched to the site palette
sanity/presentation resolve.ts — which page each document affects
sanity/seedContent  the original copy — used by the seed script and as the
                    fallback when Sanity is unavailable
scripts/seed.ts     writes seedContent into a fresh dataset
```

`npm run lint` runs `tsc --noEmit`.

Components live at the repository root rather than under `app/` because Next
reserves filenames like `icon.tsx` and `page.tsx` inside the app directory and
would try to build them as routes.
