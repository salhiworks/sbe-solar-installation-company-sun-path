# Making Noonmark yours

Most of the website is the owner's to change in the dashboard, without code.
A few things are code on purpose: the layout, the services' questions, the
colours a design can carry, the bundled photographs.

## In the dashboard (`/admin/`)

**Settings** — the business's name (it is the wordmark, the page titles and
the footer), phone, email, address, messaging link, the website's address,
**Region and currency** (language, time zone, currency — prices show only
once a currency is chosen), **Service areas** (name + postcode beginnings),
taking online requests on or off, the **urgent notice** (shown with your phone number when a visitor answers “Is anything burning, sparking, smoking or smelling of burning?” with yes — keep it honest: a request form is not an emergency line, it must never promise a response time, and it keeps 999 and 105 or your country's numbers; 300 characters at most), **Email** (the sender
name and address request emails come from — a separate setting: change the
sender name too when you rename the business). The default words
of the website name no business and no town: read every section of
**Website** anyway and make it yours.

**Services** — names, summaries, descriptions, starting price and price note,
a photo per service, which services are offered, and the request form's
questions. In a description, lines that start with `- ` become the
**Included** list on the service page; blank lines separate paragraphs.

**Projects** — the portfolio: title, place (a neighbourhood, never a street
address), month, services, summary, story and photos. Give a pair of photos
the roles **Before** and **After** with the same pair number and the project
page shows a before-and-after comparison. Only published projects are public.

**Website** — the words and pictures of `src/site/content.ts`:

| Section | What it controls |
|---|---|
| Brand | logo (optional; otherwise the noon mark and the name are set as the wordmark), accent colour (Ember, Cell blue, Verdigris, Twilight, Dusk — every one keeps text readable), the short descriptor beside the name |
| Home page — top | the line above the headline, the headline (put words between `*asterisks*` to set them in the accent colour), the introduction, the main photo (shown in a circle — the sun), the button and the second link (by default to the sun-path dial) |
| Sun-path dial | show it or not, its title and introduction. The drawing and the eight directions' words are code (`src/components/SunPath.tsx`, `FACINGS`): they describe when the sun is in front of a roof slope, never output or savings — keep it that way. Each direction opens the request form at **Rooftop solar panels** with the roof-direction question answered; if you remove that service or its `roof_facing` question, the form opens without the answer |
| Safety notice | the notice on the home, request and contact pages: show it or not, its title, the danger line (keep away, call 999) and the supply line (105 for power cuts and damaged power lines in Great Britain; NIE Networks 03457 643 643 in Northern Ireland; elsewhere your country's numbers). Never turn it into an emergency promise (“24/7”, “emergency call-out”) unless you really run one |
| Home page — sections | the services and projects titles and introductions, the five steps of “From first question to switch-on”, **The paperwork, in plain words** (planning, the grid connection, electrical safety, consent — general and true by default; read them against how you work), the closing call to action |
| About page | title, introduction, text, photo, up to four principles, and **Registrations and memberships** — empty by default and hidden while empty |
| Service areas page | title, introduction, photo (the list itself is in Settings) |
| Contact page | introduction, when you answer (optional) |
| Questions and answers | up to eight, shown on Contact and Request a quote |
| Privacy page | the text. **Check it against how you really handle requests before publishing** |
| Footer | short line, legal line (company number…), Instagram, “Owner sign-in” link on or off |
| Search engines | the home page's description |

Save draft → Preview → Publish. Published words show at once; the pages search
engines read change at the next build (README, “Publishing”).

## Your registrations, the paperwork and figures

The starter invents no certification, scheme membership, registration,
licence, guarantee, warranty or response time — and states **no** generation,
saving, payback, bill-reduction, export-payment, grant, efficiency or
lifespan figure. Neither should you, unless it is true and you can show how
you got it. What the defaults say, and why:

- **Your certifications and registrations** — for example an installer
  certification scheme for solar PV and batteries, a competent person scheme
  registration for the electrical work, a consumer code membership: add only
  the ones you really hold, with their numbers, under **Website → About page →
  Registrations and memberships**. If a scheme your customers rely on (for an
  export payment, say) requires a certification you do not hold, say so
  plainly rather than leave them to assume.
- **The grid connection.** The defaults say a system that connects to the
  grid involves the local distribution network operator — notified after
  connection for smaller systems, agreed beforehand for larger ones or ones
  whose battery adds capacity — and that you handle it. They name no
  threshold; if you want to, check the operator's current rules first.
- **Electrical safety.** The defaults say the electrical work is notifiable
  under the Building Regulations and certified through a competent person
  scheme or building control. Say which applies to you.
- **Planning.** The defaults say panels on a house roof are often permitted
  development in England within limits, that listed buildings need consent,
  and that conservation areas, flats and some streets have extra rules. The
  permitted-development rules for solar changed on 27 August 2026 (with a
  transition to 27 August 2027): check the Planning Portal before you add any
  specific limit. Outside England, rewrite the item for your nation.
- **Figures.** If you add a figure — an output, a saving, a payback, a price
  per kWh — it is your claim to stand behind: base it on the customer's own
  survey, never on a website default. There is no savings calculator, on
  purpose.
- **Emergencies.** The form, the safety notice and the urgent notice all say
  the form is not an emergency line. If you do offer out-of-hours callouts,
  say so in your own words, with the conditions — and only if it is true.

## Selling outside the UK

The demo business is in Reading, so the samples are British: English as
written in the UK, pounds, the London time zone, metres and postcodes. A
business elsewhere changes these in the dashboard, without code:

- **Settings → Region and currency.** *Language and region* (a code such as
  `en-US`, `en-IE`, `fr-FR`) sets how dates and amounts are written and
  the language every page declares (`<html lang>`, written into the pages at
  the next build). *Currency* — choose it before entering prices: it cannot
  change once amounts are recorded. *Time zone* — request times and the dates
  visitors may choose follow it (a new installation starts on UTC).
  *Measurements* — metric or imperial.
- **999 and 105** in the safety notice and the urgent notice are Great Britain's: change both (Website → Safety notice; Settings → urgent notice), and rewrite **The paperwork** for your country's planning, grid and electrical rules.
- **Phone numbers.** Write the public phone (Settings → Contact methods) the
  way your customers dial it. The call link keeps only the digits and a
  leading `+`, so the international form (`+33 1 23 45 67 89`) works from
  anywhere. Visitors may type any number of 6–15 digits, with spaces,
  brackets, dots, dashes and a leading `+`.
- **Words that are code.** The form's own labels (“Postcode”, “Your name”…)
  and the page furniture are English in
  `src/quote/QuoteForm.tsx` and `src/components`; change them there for
  another language or for “ZIP code”. Everything the owner writes is in the
  dashboard.

## In the code

| To change | Edit | Then |
|---|---|---|
| The services and their questions for a **new** installation | `src/site/niche.ts` | `setup` installs them in a new project. On a running website, change them in the dashboard instead — never reuse an option id for a different meaning |
| The defaults of the dashboard's fields, or add a field | `src/site/content.ts` (+ the component that shows it) | Keep field ids: they are the stored keys |
| The accent colours the owner may choose | `src/site/palette.ts` → `ACCENTS` | Each must keep 4.5:1 contrast with white text and as text on the sky (`#f1f5f8`), sky 2 (`#e2eaf1`) and sun wash (`#fff3e6`) backgrounds — check before adding one |
| The dial's words for each direction, its latitude, the service it opens | `src/components/SunPath.tsx` → `FACINGS`, `LAT`, `SERVICE_FOR_FACING` | Words describe the sun's position only. The latitude is 51.5° N (southern England); change it for a business far north or south — the tracks are computed from it |
| The hour a service's marker sits at on the array | `src/site/model.ts` → `serviceHour` | Decoration only; unknown services are spread across the day |
| Colours, type, spacing | `src/styles/index.css` (tokens at the top) | DESIGN.md says what each is for |
| The demo | `src/site/demo.ts` | Fictional data only: `.example` addresses, drama-range phone numbers |
| The address and indexing | `.env` → `SITE_URL`, `SITE_INDEXING=off` | — |

### Replacing the bundled photographs

The bundled photographs are real stock photographs under the Pexels licence
(PHOTOS.md; credits in ASSETS.md) — illustration, never your business's work.
They fill the home page, the service pages and the About and Areas pages
until the owner uploads photos in the dashboard — the dashboard's photos
always win. Projects never use bundled photos on a live website.

To change the bundled set itself: put your masters (at least 2000 px wide)
in a folder **outside** the repository, edit `photos.json` (one entry per
photo: id, master file, widths, crop, alternative text), then in this folder:

```bash
npm install --no-save sharp@0.34.5          # once: the image tool (not part of the website)
node scripts/process-photos.mjs --masters <folder>
```

It writes AVIF and WebP at three or four widths to `public/photos/` and the
registry `src/site/photos.generated.ts`. Update PHOTOS.md with where each
photo came from and its licence. Never hotlink; never use a photo whose
licence you cannot state.

### What to leave alone

- The request form's rules (validation, request keys, retries, a changed
  form, a paused business) belong to the engine's form controller. Change the
  layout in `src/quote/QuoteForm.tsx`, never the rules.
- `src/site/templates.tsx` renders the same components the browser does; the
  data it embeds is public data only. Never pass it anything private.
- The dashboard is the engine's (`/admin/`). Do not build another one.
