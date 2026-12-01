import { useState, type ReactNode } from 'react';
import { currencyExponent, formatMoney, type Business, type ProjectImage, type ProjectSummary, type Service } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { coverImage, flag, imagePairs, list, monthLabel, paragraphs, serviceHour, text } from '../site/model';
import type { PhotoId } from '../site/photos.generated';
import { BundledPicture, MediaPicture } from './Picture';
import { telHref } from './Layout';

/** The bundled photograph for each of the six default services (used until the owner uploads one). */
export const SERVICE_PHOTOS: Record<string, PhotoId> = {
  'solar-panels': 'service-panels',
  'battery-storage': 'service-battery',
  'ev-charge-points': 'service-ev',
  'flat-roofs-outbuildings': 'service-flat',
  'system-checks': 'service-checks',
  'bird-protection': 'service-birds',
};

export function ServiceImage({ service, sizes, priority, className }: { service: Service; sizes: string; priority?: boolean; className?: string }) {
  if (service.image) return <MediaPicture image={service.image} sizes={sizes} priority={priority} className={className} />;
  const bundled = SERVICE_PHOTOS[service.slug];
  return bundled ? <BundledPicture id={bundled} sizes={sizes} priority={priority} className={className} /> : <div className={`${className ?? ''} picture-blank`} aria-hidden="true" />;
}

/** "From £450", or null without a price or a currency. */
export function priceOf(service: Service, business: Business): string | null {
  if (service.startingPriceMinor === null || !business.currency) return null;
  const major = service.startingPriceMinor / 10 ** currencyExponent(business.currency);
  const label = Number.isInteger(major)
    ? new Intl.NumberFormat(business.locale || 'en-GB', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(major)
    : formatMoney(service.startingPriceMinor, business.currency, business.locale);
  return `From ${label}`;
}

/** "09:00" for an hour of the day: the marker of a service on the sun's arc. */
const clock = (h: number) => `${String(h).padStart(2, '0')}:00`;

/**
 * The services as an array of modules: each one a panel with its cell grid,
 * mounted on rails, carrying a small sun marker at its place on the day's
 * arc (decoration only).
 */
export function ServiceArray({ services, headingLevel = 3 }: { services: Service[]; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  if (!services.length) return <p className="empty">Services will appear here once they are published.</p>;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <ol className="array">
      {services.map((s, i) => {
        const price = priceOf(s, data.business);
        const hour = serviceHour(s.slug, i, services.length);
        return (
          <li key={s.slug} className="module" style={{ ['--hour' as string]: (hour - 6) / 12 }}>
            <a className="module-link" href={href(`/services/${s.slug}/`)}>
              <span className="module-sun" aria-hidden="true">
                <span className="module-sun-track" />
                <span className="module-sun-dot" />
                <span className="module-sun-time">{clock(hour)}</span>
              </span>
              <Heading className="module-name">{s.name}</Heading>
              {s.summary ? <p className="module-summary">{s.summary}</p> : <span />}
              <span className="module-price">
                {price ?? s.priceNote ?? ''}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function ProjectMeta({ project }: { project: ProjectSummary }) {
  const { data } = useSite();
  const month = monthLabel(project.completedMonth, data.business.locale);
  const parts = [project.place, month].filter(Boolean);
  return parts.length ? <p className="meta">{parts.join(' · ')}</p> : null;
}

export function ProjectTile({ project, sizes, headingLevel = 3 }: { project: ProjectSummary; sizes: string; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  const cover = coverImage(project);
  const hasPair = imagePairs(project.images).pairs.length > 0;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="roof-card">
      <a href={href(`/projects/${project.slug}/`)} className="roof-card-link">
        <div className="roof-card-image">
          {cover ? <MediaPicture image={cover} sizes={sizes} alt="" /> : <div className="picture-blank" aria-hidden="true" />}
          <span className="roof-card-shadow" aria-hidden="true" />
          <span className="roof-card-tags" aria-hidden="true">
            {hasPair ? <span className="tag">Before / after</span> : null}
            {data.mode !== 'live' ? <span className="tag tag--quiet">Demonstration</span> : null}
          </span>
        </div>
        <Heading className="roof-card-title">{project.title}</Heading>
      </a>
      <ProjectMeta project={project} />
      {project.services.length ? <p className="roof-card-services">{project.services.map((s) => s.name).join(' · ')}</p> : null}
    </article>
  );
}

/**
 * Before and after, side by side as built. Once the page is interactive it
 * becomes one frame with a slider (a native range input: keyboard and
 * screen reader friendly). Only for a genuine pair the owner uploads.
 */
export function BeforeAfter({ before, after, sizes }: { before: ProjectImage; after: ProjectImage; sizes: string }) {
  const mounted = useMounted();
  const [split, setSplit] = useState(50);
  if (!mounted) {
    return (
      <div className="before-after before-after--static">
        <figure>
          <MediaPicture image={before} sizes={sizes} />
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <MediaPicture image={after} sizes={sizes} />
          <figcaption>After</figcaption>
        </figure>
      </div>
    );
  }
  return (
    <figure className="before-after before-after--slider" style={{ ['--split' as string]: `${split}%` }}>
      <div className="before-after-frame">
        <MediaPicture image={after} sizes={sizes} className="before-after-after" />
        <MediaPicture image={before} sizes={sizes} className="before-after-before" />
        <span className="before-after-label before-after-label--before" aria-hidden="true">
          Before
        </span>
        <span className="before-after-label before-after-label--after" aria-hidden="true">
          After
        </span>
        <span className="before-after-handle" aria-hidden="true" />
      </div>
      <label className="before-after-control">
        <span className="visually-hidden">Compare before and after: percentage of the before photo shown</span>
        <input type="range" min={0} max={100} step={1} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-valuetext={`${split}% before, ${100 - split}% after`} />
      </label>
      <figcaption className="visually-hidden">
        Before: {before.alt}. After: {after.alt}.
      </figcaption>
    </figure>
  );
}

/** From first question to switch-on: the steps as a day, from dawn on the left to dusk on the right (upright on phones). */
export function Process() {
  const { data } = useSite();
  const steps = list<{ title?: string; body?: string }>(data.values, 'process.steps').filter((s) => (s.title ?? '').trim());
  if (!steps.length) return null;
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="section-head">
        <p className="label">From request to quotation</p>
        <h2 id="process-title" className="section-title">
          {text(data.values, 'process.title') || 'From first question to switch-on'}
        </h2>
      </div>
      <ol className="day" style={{ ['--steps' as string]: steps.length }}>
        {steps.map((s, i) => (
          <li key={i} className="day-step" style={{ ['--t' as string]: steps.length > 1 ? i / (steps.length - 1) : 0.5 }}>
            <span className="day-sun" aria-hidden="true">
              {i + 1}
            </span>
            <h3>{s.title}</h3>
            {s.body ? <p>{s.body}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** The paperwork a solar job involves, in general and honest terms (owner-editable). */
export function Paperwork() {
  const { data } = useSite();
  const items = list<{ title?: string; body?: string }>(data.values, 'paperwork.items').filter((s) => (s.title ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section paperwork" aria-labelledby="paperwork-title">
      <div className="section-head">
        <p className="label">Before anything goes on the roof</p>
        <h2 id="paperwork-title" className="section-title">
          {text(data.values, 'paperwork.title') || 'The paperwork, in plain words'}
        </h2>
      </div>
      <dl className="paperwork-list">
        {items.map((item, i) => (
          <div key={i} className="paperwork-item">
            <dt>
              <span className="paperwork-no" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              {item.title}
            </dt>
            {paragraphs(item.body ?? '').map((p, j) => (
              <dd key={j}>{p}</dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  );
}

/**
 * The safety notice: a request form is not an emergency line. Danger: keep
 * away and call 999. Power lines and supply: 105. Owner-editable words.
 */
export function SafetyNotice({ compact = false, headingId = 'safety-title' }: { compact?: boolean; headingId?: string }) {
  const { data } = useSite();
  const v = data.values;
  if (!flag(v, 'safety.show')) return null;
  const danger = text(v, 'safety.danger');
  const supply = text(v, 'safety.supply');
  const phone = data.business.phone;
  return (
    <aside className={`safety${compact ? ' safety--compact' : ''}`} aria-labelledby={headingId}>
      <h2 id={headingId} className="safety-title">
        <span className="safety-sign" aria-hidden="true" />
        {text(v, 'safety.title') || 'Not an emergency line'}
      </h2>
      <div className="safety-body">
        {danger ? (
          <p className="safety-item">
            <span className="safety-kind">Danger</span>
            {danger}
          </p>
        ) : null}
        {supply ? (
          <p className="safety-item">
            <span className="safety-kind">Supply</span>
            {supply}
          </p>
        ) : null}
        {phone && !compact ? (
          <p className="safety-item">
            <span className="safety-kind">A fault</span>
            A system fault that isn’t dangerous? Phone <a href={telHref(phone)}>{phone}</a> or use the form.
          </p>
        ) : null}
      </div>
    </aside>
  );
}

export function Faq({ headingId = 'faq-title' }: { headingId?: string }) {
  const { data } = useSite();
  const items = list<{ question?: string; answer?: string }>(data.values, 'faq.items').filter((q) => (q.question ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section faq" aria-labelledby={headingId}>
      <div className="section-head">
        <h2 id={headingId} className="section-title">
          {text(data.values, 'faq.title') || 'Questions'}
        </h2>
      </div>
      <div className="faq-list">
        {items.map((q, i) => (
          <details key={i} className="faq-item">
            <summary>{q.question}</summary>
            {paragraphs(q.answer ?? '').map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}

/** The closing band: dusk, the sun on the horizon. */
export function ClosingBand({ service }: { service?: string }) {
  const { data } = useSite();
  const href = useHref();
  const heading = text(data.values, 'home.closingTitle');
  const body = text(data.values, 'home.closingBody');
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-inner">
        <span className="closing-sun" aria-hidden="true" />
        <h2 id="closing-title" className="display closing-title">
          {heading || 'Tell us about your roof.'}
        </h2>
        <div className="closing-side">
          {body ? <p>{body}</p> : null}
          <a className="button button--light button--large" href={href(service ? `/quote/?service=${encodeURIComponent(service)}` : '/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Request a quote'}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, intro, children }: { eyebrow?: ReactNode; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      {eyebrow ? <div className="label">{eyebrow}</div> : null}
      <h1 className="display page-title">{title}</h1>
      {intro ? <p className="page-intro">{intro}</p> : null}
      {children}
    </header>
  );
}
