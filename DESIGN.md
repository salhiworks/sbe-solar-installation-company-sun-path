# Noonmark — design

**Subject.** A domestic solar installer in Reading, Berkshire (fictional,
demonstration content): rooftop solar panels, battery storage, EV charge
points, flat-roof, garage and garden arrays, checks and inverters for existing
systems, bird protection and cleaning. **Reader.** A householder wondering
whether their roof “is any good for solar” — often unsure which way it faces,
worried about planning, wary of sales pressure. **The page's job.** Answer the
first question honestly — which part of the day reaches my roof? — without
turning it into a promise; let them describe the roof as they understand it;
and ask for a survey and a written quotation without feeling they have bought
anything.

## The business (research, 2026-11-27)

**What a domestic solar installer sells.** Planned work, quoted after a
survey: a rooftop PV system (survey of the roof, its structure, covering,
orientation and shading; a design; scaffolding, rails, panels, inverter,
protection and connection to the consumer unit; the grid notification; a
handover), batteries added to new or existing systems, home EV charge points
(a dedicated circuit and protection, often a check of the supply), arrays on
flat roofs, garages, garden buildings or ground frames when the main roof
does not suit, checks and fault-finding on existing systems (inverter faults,
monitoring, damage, inverter replacement), and bird mesh and cleaning.

**What an installer needs before a survey or quotation** (and so the form
asks, per service — `src/site/niche.ts`):
- the roof **as the visitor understands it**: which way it faces (a best
  guess; the dial can answer it), what it is covered with (concrete or clay
  tiles, slate, flat, metal), what could shade it (trees, a chimney or dormer,
  neighbouring buildings);
- the **property** (detached, semi, terraced, bungalow, flat…) and whether the
  visitor may decide about it — owner, leaseholder or tenant (leaseholders and
  tenants need written consent);
- whether it is **listed or in a conservation area** (planning: listed
  buildings need planning permission and listed building consent; conservation
  areas, flats and Article 4 areas add limits);
- a **rough** annual electricity use, only if they want to share it (ranges,
  “I don't know” included; it is printed on an annual bill) — never an account
  or meter number;
- interest in a **battery**, an **EV** (owned or planned), existing panels;
- for a charge point: where the car is parked (off-street only) and roughly
  how far that is from the consumer unit;
- for checks: what they noticed (warning light, blank inverter, monitoring
  stopped, damage), the system's age, whether they have the handover
  paperwork — and **whether anything is burning, sparking or smelling of
  burning**, which brings up the engine's urgent notice;
- for bird protection: what is happening and how many storeys up (access);
- timing (a preference, not a booking).

**What the form never asks.** Energy-supplier account numbers, the meter's
MPAN or serial, bank or card details, door or key-safe codes, alarm details,
or **when the home is empty** (so no “is someone usually home in the day?”,
even though it bears on self-consumption). Uploads: none (the engine takes no
attachments; the form says photos come later by email, only if useful). The
notes field and the privacy text ask people not to include codes, account or
meter numbers or bank details, and say that anything the network operator
needs later is asked for then, with a reason.

**No figures.** The website states **no** generation (kWh, kWp), saving,
payback period, bill reduction, export-payment rate, grant or scheme amount,
panel efficiency or lifespan, and no scheme membership (MCS or any other) — not
in copy, not in the demo, not in a calculator (there is deliberately none).
The FAQ says why: what a system does depends on the roof, the shade, the
weather, the equipment and how the home uses electricity. The only numbers a
visitor sees are the ranges they may pick to describe their own use, and the
demo's fictional prices for a check.

**Regulated work, in general terms** (`content.ts` → “The paperwork, in plain
words”, owner-editable):
- **Planning.** Panels on a house roof are often permitted development in
  England, within limits; listed buildings need planning permission and
  listed building consent; conservation areas, flats and some streets have
  extra rules. (The permitted-development right for solar was updated on
  27 August 2026 with a transitional period to 27 August 2027 — the site names
  no specific limit for that reason.)
- **The grid connection.** A grid-connected system involves the local
  distribution network operator: smaller systems are notified after
  connection (G98), larger ones — or ones whose battery adds capacity — need
  the operator's agreement first (G99). The site says “smaller” and
  “larger”, never a threshold.
- **Electrical safety.** The electrical work is notifiable under the Building
  Regulations: certified by an installer registered with a competent person
  scheme, or notified to building control.
- **Consent** for leaseholders and tenants.
The owner adds their own certifications and registrations (About →
Registrations and memberships, empty and hidden by default; CUSTOMIZE.md).

**Safety and emergencies.** Nobody watches a web form around the clock. The
safety notice (home, request, contact pages) and the urgent notice say: if
anything is burning, sparking or smells of burning, keep away from the
panels, cables and inverter and call **999**; for damaged power lines, a
damaged meter or a power cut, call **105** (Great Britain's free number for
the electricity network operators; Northern Ireland: NIE Networks
03457 643 643). No “24/7”, no “emergency call-out”, no response time anywhere.

Sources (2026-11-27, by ordinary web search and one page read each where
noted): the Planning Portal's solar panels pages (on a house or building;
stand-alone equipment) and its conservation-area FAQ, Historic England's
“Consents and permissions for PV systems” and council guidance pages (search
summaries) — for planning, listed buildings, conservation and Article 4
areas, and the 27 August 2026 update; the Energy Networks Association's G98
and G99 summary guides (hosted by SSEN) and installer guides to the DNO
application (search summaries) — for connect-and-notify versus prior
agreement, without thresholds, which the sources give inconsistently;
powercut105.com (read) and network operators' safety pages (UK Power
Networks, SP Energy Networks, SSEN; search summaries) — 105 for power cuts
and damaged lines, 999 for danger to life; NIE Networks' power cuts page
(read) for 03457 643 643. The Energy Saving Trust's solar page refused an
automated read (HTTP 403) and is not relied on.

**No invented claims.** No reviews, ratings, years in business,
certifications, guarantees, response times or outcomes. Demo projects describe
only what their stock photograph shows; no before/after (no genuine matching
pair exists).

## The idea: the sun path

The sun crosses the sky on a track that depends only on the latitude and the
date. Installers draw it as a **sun-path diagram**: a plan of the sky, the
horizon round the edge, the zenith in the middle, the sun's track for the
solstices and equinoxes across it. Noonmark draws it for 51.5° N (southern
England) — computed from the sun's declination and hour angle in
`src/components/SunPath.tsx`, the same at build time and in the browser —
and makes it useful: eight compass points round the dial turn a small house
so that its roof slope faces that way; the half of the sky in front of the
slope is lit and the hour dots on each track inside it glow. Beside it, one
sentence in plain words (“Morning sun, from sunrise until around midday, in
every season…”) and a button that opens the request form with the direction
answered (`/quote/?service=solar-panels&facing=e`); the form's details step
shows “The work — Rooftop solar panels · From the sun-path dial — East-facing
roof”. A note under the dial says what it is not: not a forecast, nothing
about shade, pitch or output — the survey does that.

Without JavaScript (and for search engines) the eight points are plain links
into the form, and the text for south is shown. With JavaScript they are
native radio buttons (arrow keys move round the compass; the readout is a
polite live region).

The language carries through the site: the hero photograph is a **sun disc**
under a dotted day-arc with hour marks and a noon dot, a warm **horizon** line
under it; services are an **array of modules** — panel-blue cards with a
faint cell grid, mounted on two rails, each carrying a small sun at its own
hour on a tiny arc (decoration, labelled `07:00`…`18:00`); project photographs
have a **cast shadow** across one corner (a gnomon's diagonal); “From first
question to switch-on” is a **day**: five suns rising and setting along an
arc (a vertical line on phones); the form's progress is a sun travelling
along a day track; the closing band is **dusk**, with the sun on the horizon;
the footer is night with a sunset edge.

Concepts explored and why A was chosen:
`concepts/solar-installation-company-sun-path/CONCEPT.md` in the collection.

## Composition (home)

1. Headline (Space Grotesk, very large, tight) with the eyebrow, introduction,
   button, link to the dial and the “not a booking” line — beside the sun disc
   under its day-arc. A horizon line closes the hero.
2. Services as an array of six modules on rails (three across on desktop).
3. The sun-path dial on dusk navy.
4. Three projects with cast-shadow corners.
5. From first question to switch-on — five suns along the day's arc.
6. The paperwork in plain words (a numbered definition list) beside a
   close-up of panel cells cut on a diagonal.
7. The safety notice — a white card with a hard dusk shadow and a warning
   triangle with a bolt.
8. Areas as one line of names; the dusk closing band.

## Tokens

| Token | Value | Use |
|---|---|---|
| Sky | `#f1f5f8` | the ground |
| Sky 2 / 3 | `#e2eaf1` / `#d3dfea` | quiet panels, the array's frame |
| White | `#ffffff` | the form card, choices, the safety card |
| Ink / Dusk | `#14213a` | text (14.6:1 on sky), the dial and closing grounds |
| Ink soft | `#46546b` | secondary text (7.0:1 on sky, 6.3:1 on sky 2, 7.7:1 on white) |
| Dusk 2 / 3 | `#1c2d4c` / `#0d1628` | the dial's sky, the footer |
| Night text / soft | `#e9eef5` / `#b8c5d8` | text on dusk (13.8:1 / 9.2:1), on panel blue (soft 7.5:1) |
| Cell | `#17305a` | the service modules |
| Sun | `#f08a24` | the sun only: arcs, dots, the dial's summer track, markers. Never text; dusk text on it 6.4:1 (the dial's chosen point, the dial button) |
| Sun pale / wash | `#ffd9ae` / `#fff3e6` | the equinox track, the lit roof slope; checked choices and tickets (ink text 14.7:1) |
| Winter | `#8db4e2` | the shortest day's track |
| Error | `#a3261b` | form errors (7.4:1 on white) |
| Accent (owner) | Ember `#b03d12` (default), Cell blue `#1d4f91`, Verdigris `#0f5e57`, Twilight `#6a3e8e`, Dusk `#14213a` | buttons and links — each ≥ 5.96:1 with white text and ≥ 4.9:1 as text on sky, sky 2 and sun wash (`src/site/palette.ts`) |

The sun and night colours are fixed — they mean something — so the owner
chooses only the accent.

## Type

- **Space Grotesk** (variable 300–700, `@fontsource-variable/space-grotesk`
  5.3.0, OFL): the headline, titles, names, labels, figures of the drawing,
  buttons, the form's labels and inputs.
- **Source Serif 4** (variable with optical sizes,
  `@fontsource-variable/source-serif-4` 5.3.1, OFL): reading text — an
  editorial serif body set against a technical display face, unlike any other
  starter in the collection.
- The latin Space Grotesk file is preloaded (`vite.config.ts`).

### Fallback faces

Metric-matched fallbacks (`@font-face` with `size-adjust` at the top of
`src/styles/index.css`) keep a late web font from re-wrapping the hero. Each
was measured in Chromium on macOS (2026-11-27) as the width of one sample
sentence in the web font divided by its width in the local font. Source
Serif 4 has optical sizes, so its width depends on the size: it was measured
at 20 px, the hero introduction's size (at 17 px, the body size, the ratio is
103.9 %, at 100 px 91.5 %); Space Grotesk's ratio is the same at every size.

| Stands in for | Local font | `size-adjust` |
|---|---|---|
| Space Grotesk 300–549 (labels' light uses, inputs) | Arial | 108.7 % (400 against 400) |
| Space Grotesk 550–700 (headline 650, titles, buttons) | Arial Bold | 101.1 % (650 against 700) |
| Source Serif 4 200–549 (reading text) | Georgia | 101 % (measured 100.6 % for a sample sentence at 20 px and 100.3 % for the hero introduction itself; set to 101 % so the introduction keeps its lines at every width) |
| Source Serif 4 550–900 (bold in text) | Georgia Bold | 88.2 % (650 against 700, at 20 px) |

A device without these fonts falls through to the next family (measured on
macOS only, as for the other starters). `tests/fonts.spec.ts` checks that the
headline and the introduction keep their number of lines with the web fonts
blocked, at 1440, 768, 390 and 320 px.

## Accessibility

WCAG 2.2 AA: axe clean on every page and every form step; skip link; visible
focus (dusk ring on sky, sun ring on dusk); 44 px targets (the dial's points,
the modules, chips, the footer); every choice is a native radio or checkbox
(the dial's points too); the dial's drawing is `aria-hidden` and fully
described in words beside it; reduced motion stops every transition (the
house turning, the sun on the progress track); the safety notice is an
`aside` with its own heading.
