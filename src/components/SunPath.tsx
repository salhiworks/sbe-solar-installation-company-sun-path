// The sun-path dial — Noonmark's signature. A plan view of the sky over a
// house, the way installers draw a sun-path diagram: the compass round the
// edge, the sun's path on the longest day, at the equinoxes and on the
// shortest day (drawn from the sun's geometry at a latitude of 51.5° north,
// southern England), and a roof slope that turns to face the direction the
// visitor picks. The dots on each path are the sun's position on the hour; the
// ones in front of the chosen slope are lit.
//
// It describes geometry only — when the sun is in front of a roof slope —
// never output, savings or suitability. Every direction is also a plain link
// that opens the request form with the direction filled in (?facing=), which
// is all a visitor without JavaScript gets, and all a search engine reads.
import { useState } from 'react';
import { useHref, useMounted, useSite } from '../site/context';
import { text } from '../site/model';
import { FACING_OPTIONS } from '../site/niche';

/** Each facing: its compass bearing (degrees from north) and what the sun does for that slope, in plain words. */
export const FACINGS: Record<string, { bearing: number; label: string; reads: string }> = {
  n: { bearing: 0, label: 'North', reads: 'The least direct sun of any direction: in summer a little early and late in the day, in winter almost none. Another slope, a flat roof or the garden may suit better — a survey will say.' },
  ne: { bearing: 45, label: 'North-east', reads: 'Early-morning sun in the summer months; little direct sun for the rest of the day or the year.' },
  e: { bearing: 90, label: 'East', reads: 'Morning sun, from sunrise until around midday, in every season. The afternoon sun is behind the ridge.' },
  se: { bearing: 135, label: 'South-east', reads: 'Sun from sunrise into the early afternoon, in summer and in winter.' },
  s: { bearing: 180, label: 'South', reads: 'Faces the sun for most of the day, from mid-morning to late afternoon, in every season — including the low winter sun.' },
  sw: { bearing: 225, label: 'South-west', reads: 'Sun from late morning until the evening, in summer and in winter.' },
  w: { bearing: 270, label: 'West', reads: 'Afternoon and evening sun, in every season. The morning sun is behind the ridge.' },
  nw: { bearing: 315, label: 'North-west', reads: 'Evening sun in the summer months; little direct sun for the rest of the day or the year.' },
};
export const FACING_IDS = FACING_OPTIONS.map(([id]) => id);
export const SERVICE_FOR_FACING = 'solar-panels';
export const quoteLink = (facing: string) => `/quote/?service=${SERVICE_FOR_FACING}&facing=${facing}`;

// ---- The sun's geometry (no figures are shown — only shapes) ---------------

const LAT = (51.5 * Math.PI) / 180;
const C = 200; // centre of the 400 × 400 drawing
const R = 150; // the horizon circle

/** The sun at an hour of solar time on a day of declination `dec` (degrees): bearing and altitude in degrees. */
function sunAt(hour: number, dec: number): { bearing: number; altitude: number } {
  const d = (dec * Math.PI) / 180;
  const h = ((hour - 12) * 15 * Math.PI) / 180;
  const sinAlt = Math.sin(LAT) * Math.sin(d) + Math.cos(LAT) * Math.cos(d) * Math.cos(h);
  const alt = Math.asin(sinAlt);
  const cosAz = (Math.sin(d) - Math.sin(alt) * Math.sin(LAT)) / (Math.cos(alt) * Math.cos(LAT));
  let az = (Math.acos(Math.max(-1, Math.min(1, cosAz))) * 180) / Math.PI;
  if (h > 0) az = 360 - az;
  return { bearing: az, altitude: (alt * 180) / Math.PI };
}

/** Plan position of a point of the sky: the horizon on the circle, the zenith at the centre. */
function plan(bearing: number, altitude: number): [number, number] {
  const r = (R * (90 - Math.max(altitude, 0))) / 90;
  const a = (bearing * Math.PI) / 180;
  return [C + r * Math.sin(a), C - r * Math.cos(a)];
}

const round = (n: number) => Math.round(n * 10) / 10;

interface Path {
  id: 'summer' | 'equinox' | 'winter';
  d: string;
  hours: Array<{ x: number; y: number; bearing: number }>;
}

function sunPath(id: Path['id'], dec: number): Path {
  const pts: string[] = [];
  for (let t = 3; t <= 21; t += 0.1) {
    const s = sunAt(t, dec);
    if (s.altitude < 0) continue;
    const [x, y] = plan(s.bearing, s.altitude);
    pts.push(`${round(x)},${round(y)}`);
  }
  const hours = [];
  for (let t = 4; t <= 20; t++) {
    const s = sunAt(t, dec);
    if (s.altitude <= 1) continue;
    const [x, y] = plan(s.bearing, s.altitude);
    hours.push({ x: round(x), y: round(y), bearing: s.bearing });
  }
  return { id, d: `M${pts.join(' L')}`, hours };
}

// Computed once, the same at build time and in the browser (no hydration difference).
const PATHS: Path[] = [sunPath('summer', 23.44), sunPath('equinox', 0), sunPath('winter', -23.44)];

/** Whether the sun at `bearing` is in front of a slope facing `facing` (within 90° of it). */
const inFront = (bearing: number, facing: number) => Math.abs(((bearing - facing + 540) % 360) - 180) < 90;

/** The dial itself: decorative and described in words beside it. */
export function SunDial({ facing }: { facing: string }) {
  const f = FACINGS[facing] ?? FACINGS.s!;
  const b = f.bearing;
  // The lit half of the sky in front of the slope.
  const [x1, y1] = plan(b - 90, 0);
  const [x2, y2] = plan(b + 90, 0);
  return (
    <svg className="dial-svg" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <circle className="dial-sky" cx={C} cy={C} r={R} />
      <path className="dial-lit" d={`M${C},${C} L${round(x1)},${round(y1)} A${R},${R} 0 0 1 ${round(x2)},${round(y2)} Z`} />
      {[30, 60].map((alt) => (
        <circle key={alt} className="dial-ring" cx={C} cy={C} r={(R * (90 - alt)) / 90} />
      ))}
      {Array.from({ length: 36 }, (_, i) => {
        const a = (i * 10 * Math.PI) / 180;
        const long = i % 9 === 0;
        const r1 = R + 4;
        const r2 = R + (long ? 16 : 9);
        return <line key={i} className={long ? 'dial-tick dial-tick--long' : 'dial-tick'} x1={round(C + r1 * Math.sin(a))} y1={round(C - r1 * Math.cos(a))} x2={round(C + r2 * Math.sin(a))} y2={round(C - r2 * Math.cos(a))} />;
      })}
      {PATHS.map((p) => (
        <g key={p.id} className={`dial-path dial-path--${p.id}`}>
          <path d={p.d} />
          {p.hours.map((h, i) => (
            <circle key={i} cx={h.x} cy={h.y} r={p.id === 'equinox' ? 3 : 4.5} className={inFront(h.bearing, b) ? 'dial-hour dial-hour--lit' : 'dial-hour'} />
          ))}
        </g>
      ))}
      <g className="dial-house" transform={`rotate(${b - 180} ${C} ${C})`}>
        {/* The house in plan: the ridge across, the chosen slope below it (drawn facing south, then turned to the bearing). */}
        <rect className="dial-roof" x={C - 46} y={C - 30} width="92" height="60" />
        <rect className="dial-slope" x={C - 46} y={C} width="92" height="30" />
        <line className="dial-ridge" x1={C - 46} y1={C} x2={C + 46} y2={C} />
        <path className="dial-arrow" d={`M${C},${C + 34} l0,22 m-7,-8 l7,8 l7,-8`} />
      </g>
      <circle className="dial-noon" cx={C} cy={C} r="3" />
    </svg>
  );
}

export function SunPath() {
  const { data } = useSite();
  const href = useHref();
  const mounted = useMounted();
  const [facing, setFacing] = useState('s');
  const v = data.values;
  const current = FACINGS[facing]!;
  return (
    <section id="sun-path" className="sunpath" aria-labelledby="sunpath-title">
      <div className="sunpath-head">
        <p className="label label--light">The sun-path dial</p>
        <h2 id="sunpath-title" className="section-title">
          {text(v, 'dial.title') || 'Which way does your roof face?'}
        </h2>
        {text(v, 'dial.intro') ? <p className="sunpath-intro">{text(v, 'dial.intro')}</p> : null}
      </div>
      <div className="sunpath-body">
        <div className="dial" data-facing={facing}>
          <SunDial facing={facing} />
          {mounted ? (
            <fieldset className="dial-points">
              <legend className="visually-hidden">The direction your roof slopes down towards</legend>
              {FACING_IDS.map((id) => (
                <label key={id} className={`dial-point dial-point--${id}`}>
                  <input type="radio" name="facing" value={id} checked={facing === id} onChange={() => setFacing(id)} />
                  <span aria-hidden="true">{id.toUpperCase()}</span>
                  <span className="visually-hidden">{FACINGS[id]!.label}</span>
                </label>
              ))}
            </fieldset>
          ) : (
            <ul className="dial-points">
              {FACING_IDS.map((id) => (
                <li key={id} className={`dial-point dial-point--${id}`}>
                  <a className="dial-point-link" href={href(quoteLink(id))}>
                    <span aria-hidden="true">{id.toUpperCase()}</span>
                    <span className="visually-hidden">{FACINGS[id]!.label}-facing roof: request a quote</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="sunpath-read">
          <p className="sunpath-facing" aria-live="polite">
            <span className="sunpath-facing-label">{current.label}-facing roof</span>
            <span className="sunpath-facing-text">{current.reads}</span>
          </p>
          <a className="button button--sun button--large" href={href(quoteLink(facing))}>
            Start a quote for a {current.label.toLowerCase()}-facing roof
          </a>
          <ul className="sunpath-key" aria-label="How to read the dial">
            <li>
              <span className="key key--summer" aria-hidden="true" /> The sun’s path on the longest day
            </li>
            <li>
              <span className="key key--equinox" aria-hidden="true" /> In March and September
            </li>
            <li>
              <span className="key key--winter" aria-hidden="true" /> On the shortest day
            </li>
            <li>
              <span className="key key--lit" aria-hidden="true" /> Hours the sun is in front of the slope
            </li>
          </ul>
          <p className="sunpath-note">A drawing of the sun’s path for southern England, not a forecast. It shows nothing about shade, the roof’s angle or what a system would produce — the survey does that.</p>
        </div>
      </div>
    </section>
  );
}
