// The demo: a complete fictional Noonmark, run entirely in the browser by the
// engine's Demo Engine (`npm run dev:demo`, `npm run build:demo`). It makes
// no Supabase or Resend request and is never indexed. Everything here is
// invented: the business, its contact details (a reserved .example domain and
// an Ofcom drama-range Reading number) and the requests. The projects are
// EXAMPLES of how Noonmark presents its work, illustrated with real stock
// photographs (Pexels, PHOTOS.md): they describe only what each photograph
// shows — no client, place, date, system size, output, saving or "before"
// state is claimed.
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';

/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
});

const EXAMPLE = 'An example of how a finished job is presented here, illustrated with a stock photograph (credited in the starter). It describes only what the photograph shows.';

export const demo: DemoOptions = {
  niche,
  storageKey: 'noonmark-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'home.eyebrow': 'Solar installation · Reading and Berkshire',
    'home.intro': 'Rooftop panels, batteries, charge points and checks on systems you already have, across Reading and Berkshire — the roof surveyed first, the design and the paperwork explained in plain words.',
    'about.intro': 'Noonmark designs and installs solar panels, batteries and charge points for homes around Reading, and looks after systems already on the roof. We would rather tell you a roof doesn’t suit than sell you a system it can’t carry.',
    'areas.intro': 'Most of our work is in Reading and the towns and villages around it. If yours is not listed, ask anyway — we will tell you straight away whether we can help.',
    'footer.note': 'Solar panels, batteries and charge points for homes in Reading and Berkshire.',
    'seo.description': 'Noonmark installs solar panels, battery storage and EV charge points for homes in Reading and Berkshire, and checks existing systems. Request a survey and a written quotation online.',
  },
  business: {
    name: 'Noonmark',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'surveys@noonmark-solar.example',
    phone: '0118 496 0614',
  },
  prices: {
    'solar-panels': { startingPriceMinor: null },
    'battery-storage': { startingPriceMinor: null },
    'ev-charge-points': { startingPriceMinor: null },
    'flat-roofs-outbuildings': { startingPriceMinor: null },
    'system-checks': { startingPriceMinor: 14500 },
    'bird-protection': { startingPriceMinor: null },
  },
  areas: [
    { name: 'Caversham', postcodePrefixes: ['RG4'] },
    { name: 'Earley', postcodePrefixes: ['RG6'] },
    { name: 'Woodley', postcodePrefixes: ['RG5'] },
    { name: 'Tilehurst', postcodePrefixes: ['RG30', 'RG31'] },
    { name: 'Wokingham', postcodePrefixes: ['RG40', 'RG41'] },
    { name: 'Twyford', postcodePrefixes: ['RG10'] },
    { name: 'Pangbourne', postcodePrefixes: ['RG8'] },
    { name: 'Theale', postcodePrefixes: ['RG7'] },
  ],
  projects: [
    {
      slug: 'tiled-roof-array',
      title: 'Panels on a tiled roof',
      summary: 'Example: black panels on a pitched, clay-tiled house roof.',
      story: `${EXAMPLE}\n\nBlack panels on mounting rails across a pitched roof of orange clay tiles, the array kept clear of the edges.`,
      services: ['solar-panels'],
      featured: true,
      images: [photo('job-tiled-roof')],
    },
    {
      slug: 'fitting-day',
      title: 'Fitting day on a house roof',
      summary: 'Example: a panel being set down on a tiled roof.',
      story: `${EXAMPLE}\n\nThe photograph shows a gloved hand steadying a panel as it is set down on a tiled roof, below a first-floor window.`,
      services: ['solar-panels'],
      featured: true,
      images: [photo('job-fitting')],
    },
    {
      slug: 'panels-round-roof-windows',
      title: 'Panels around roof windows',
      summary: 'Example: panels laid out around rooflights on neighbouring tiled roofs.',
      story: `${EXAMPLE}\n\nRoof windows break up a roof slope, so the panels are arranged in blocks around them, clear of the window frames and the flashing.`,
      services: ['solar-panels'],
      featured: true,
      images: [photo('job-dormers')],
    },
    {
      slug: 'rooftops-in-a-row',
      title: 'Neighbouring roofs with panels',
      summary: 'Example: panels on the roofs of a row of houses.',
      story: `${EXAMPLE}\n\nBlack panels covering the steep gabled roofs of a row of houses, each laid out to its own roof slope.`,
      services: ['solar-panels'],
      images: [photo('job-row')],
    },
    {
      slug: 'panel-close-up',
      title: 'A panel on terracotta tiles',
      summary: 'Example: a single panel on curved terracotta tiles.',
      story: `${EXAMPLE}\n\nThe photograph shows one panel close up, resting on curved terracotta tiles; on a finished roof each panel is clamped to rails fixed to the rafters.`,
      services: ['solar-panels', 'system-checks'],
      images: [photo('job-close-up')],
    },
    {
      slug: 'brick-house-two-arrays',
      title: 'Two arrays on a brick house',
      summary: 'Example: two groups of panels on one roof slope of a red-brick house.',
      story: `${EXAMPLE}\n\nTwo separate groups of panels on the same slope, set out around the roof's vents rather than as one block.`,
      services: ['solar-panels'],
      images: [photo('job-brick-house')],
    },
  ],
  leads: [
    { name: 'Priya Hallam', service: 'solar-panels', ageHours: 3, status: 'new', area: 'Caversham', seen: false, note: 'South-west roof, two chimneys, asking about a battery later.' },
    { name: 'Tomasz Ellery', service: 'system-checks', ageHours: 30, status: 'contacted', area: 'Earley' },
    { name: 'Grace Okonjo', service: 'ev-charge-points', ageHours: 75, status: 'quote_sent', estimatedValueMinor: 110000, area: 'Wokingham' },
    { name: 'Hugh Penrose', service: 'battery-storage', ageHours: 190, status: 'won', estimatedValueMinor: 520000, area: 'Twyford' },
  ],
  owner: { email: 'owner@noonmark-solar.example', password: 'noonmark-demo' },
};

export default demo;
