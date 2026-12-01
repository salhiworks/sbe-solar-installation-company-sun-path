import { useHref, useSite } from '../site/context';
import { image, text } from '../site/model';
import { BundledPicture, MediaPicture } from './Picture';

/** "Solar, planned around *your* roof." → the asterisked words in the accent colour. */
export function Headline({ text: value }: { text: string }) {
  const parts = value.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

/** The day's arc over the hero photograph: sunrise on the left, noon at the top, sunset on the right. */
function DayArc() {
  const hours = [6, 8, 10, 12, 14, 16, 18];
  return (
    <svg className="hero-arc" viewBox="0 0 600 340" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMax meet">
      <path className="hero-arc-line" d="M20 330 A280 300 0 0 1 580 330" />
      {hours.map((h) => {
        const t = ((h - 6) / 12) * Math.PI;
        const x = 300 - 280 * Math.cos(t);
        const y = 330 - 300 * Math.sin(t);
        return <circle key={h} className={h === 12 ? 'hero-arc-noon' : 'hero-arc-hour'} cx={Math.round(x)} cy={Math.round(y)} r={h === 12 ? 9 : 4} />;
      })}
    </svg>
  );
}

/**
 * The home page's top: the headline on a pale sky, and the photograph in a
 * circle — the sun itself — with the day's arc drawn over it and the noon
 * line dropping from the top of the arc to the horizon under the page.
 */
export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const intro = text(v, 'home.intro');
  const secondaryLabel = text(v, 'home.secondaryLabel');
  const secondaryLink = text(v, 'home.secondaryLink');
  const dialShown = v['dial.show'] === true;
  // A link to the dial waits for the dial; a link to the portfolio waits for a project.
  const secondary = (secondaryLink === '#sun-path' && !dialShown) || (secondaryLink.startsWith('/projects') && !data.projects.length) ? '' : secondaryLink;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-text">
        {text(v, 'home.eyebrow') ? <p className="label">{text(v, 'home.eyebrow')}</p> : null}
        <h1 id="hero-title" className="display hero-title">
          <Headline text={text(v, 'home.headline') || data.business.name} />
        </h1>
        {intro ? <p className="hero-intro">{intro}</p> : null}
        <div className="hero-actions">
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(v, 'home.primaryCta') || 'Request a quote'}
          </a>
          {secondaryLabel && secondary ? (
            <a className="link-arrow" href={secondary.startsWith('/') ? href(secondary) : secondary}>
              {secondaryLabel}
            </a>
          ) : null}
        </div>
        <p className="hero-promise">A request is not a booking: the roof is surveyed, you get a written quotation, and you decide.</p>
      </div>
      <figure className="hero-figure">
        <DayArc />
        <div className="hero-disc">
          {own ? (
            <MediaPicture image={own} sizes="(min-width: 64em) 40vw, 80vw" priority className="hero-picture" />
          ) : (
            <BundledPicture id="hero-roof" sizes="(min-width: 80em) 520px, (min-width: 64em) 40vw, 80vw" priority className="hero-picture" />
          )}
        </div>
        {!own ? <figcaption className="hero-caption">Demonstration photograph</figcaption> : null}
      </figure>
    </section>
  );
}
