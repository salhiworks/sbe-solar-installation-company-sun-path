import type { ReactNode } from 'react';
import { DEMO_NOTICE } from '@profitstudio/service-business-engine/demo';
import { useHref, useSite } from '../site/context';
import { flag, image, text } from '../site/model';
import { MediaPicture } from './Picture';

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

/**
 * The mark: a noon mark — a sun disc, the horizon under it and the shadow a
 * gnomon casts at midday, pointing north. Drawn for Noonmark, nobody's logo.
 */
export function NoonMark() {
  return (
    <svg className="noon-mark" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M2 24h36" stroke="currentColor" strokeWidth="2" />
      <circle cx="20" cy="13" r="5.5" fill="var(--sun)" />
      <path d="M20 24v14" stroke="currentColor" strokeWidth="4" />
    </svg>
  );
}

export function Wordmark({ name }: { name: string }) {
  return <span className="wordmark">{name}</span>;
}

function Brand() {
  const { data } = useSite();
  const href = useHref();
  const logo = image(data.values, 'brand.logo');
  const descriptor = text(data.values, 'brand.descriptor');
  return (
    <a className="brand" href={href('/')}>
      {logo ? (
        <MediaPicture image={logo} sizes="200px" className="brand-logo" alt={data.business.name} priority />
      ) : (
        <>
          <NoonMark />
          <Wordmark name={data.business.name} />
        </>
      )}
      {descriptor ? <span className="brand-descriptor">{descriptor}</span> : null}
    </a>
  );
}

function NavLinks({ withQuote = false }: { withQuote?: boolean }) {
  const { data, route } = useSite();
  const href = useHref();
  const links: Array<{ path: string; label: string; current: boolean }> = [
    { path: '/services/', label: 'Services', current: route.kind === 'services' || route.kind === 'service' },
    ...(data.projects.length ? [{ path: '/projects/', label: 'Projects', current: route.kind === 'projects' || route.kind === 'project' }] : []),
    { path: '/about/', label: 'About', current: route.kind === 'about' },
    { path: '/areas/', label: 'Areas', current: route.kind === 'areas' },
    { path: '/contact/', label: 'Contact', current: route.kind === 'contact' },
  ];
  return (
    <ul>
      {links.map((l) => (
        <li key={l.path}>
          <a href={href(l.path)} aria-current={l.current ? 'page' : undefined}>
            {l.label}
          </a>
        </li>
      ))}
      {withQuote ? (
        <li>
          <a href={href('/quote/')} aria-current={route.kind === 'quote' ? 'page' : undefined}>
            {text(data.values, 'home.primaryCta') || 'Request a quote'}
          </a>
        </li>
      ) : null}
    </ul>
  );
}

function ModeBanner() {
  const { data } = useSite();
  const href = useHref();
  if (data.preview) {
    return (
      <div className="mode-banner mode-banner--preview" role="note">
        <p>
          {data.preview === 'draft' ? (
            <>
              <strong>Draft preview.</strong> Only you see these changes until you publish them in the dashboard.
            </>
          ) : (
            <>
              <strong>The draft could not be shown</strong> — {data.preview === 'mfa_required' ? 'finish the two-step sign-in in the dashboard first' : 'sign in to the dashboard in this browser first'}. This is the published website.
            </>
          )}{' '}
          <a href={href('/admin/')}>Open the dashboard</a>
        </p>
      </div>
    );
  }
  if (data.mode === 'demo') {
    return (
      <div className="mode-banner" role="note">
        <p>
          <strong>Demo website.</strong> {DEMO_NOTICE.website.replace(/^This is a demo website\.\s*/, '')}{' '}
          <a href={href('/admin/')}>Open the demo dashboard</a>
        </p>
      </div>
    );
  }
  if (data.mode === 'preview') {
    return (
      <div className="mode-banner" role="note">
        <p>
          <strong>Preview.</strong> Sample content from the starter — nothing you send here is recorded. Connect Supabase to go live.
        </p>
      </div>
    );
  }
  return null;
}

export function Layout({ children }: { children: ReactNode }) {
  const { data, route } = useSite();
  const href = useHref();
  const cta = text(data.values, 'home.primaryCta') || 'Request a quote';
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ModeBanner />
      <header className="masthead">
        <div className="masthead-inner">
          <Brand />
          <nav className="nav-wide" aria-label="Main">
            <NavLinks />
          </nav>
          {route.kind !== 'quote' ? (
            <a className="button button--accent masthead-cta" href={href('/quote/')}>
              {cta}
            </a>
          ) : null}
          <details className="nav-narrow">
            <summary>
              <span className="nav-narrow-label">Menu</span>
              <span className="nav-narrow-icon" aria-hidden="true" />
            </summary>
            <nav aria-label="Main">
              <NavLinks withQuote />
            </nav>
          </details>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}

function Footer() {
  const { data } = useSite();
  const href = useHref();
  const b = data.business;
  const note = text(data.values, 'footer.note');
  const legal = text(data.values, 'footer.legal');
  const instagram = text(data.values, 'footer.instagram');
  const hours = text(data.values, 'contact.hours');
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="footer-mark">
            <NoonMark />
            <Wordmark name={b.name} />
          </span>
          {note ? <p>{note}</p> : null}
        </div>
        <div>
          <h2 className="footer-heading">Contact</h2>
          <ul className="footer-list">
            {b.phone ? (
              <li>
                <a href={telHref(b.phone)}>{b.phone}</a>
              </li>
            ) : null}
            {b.email ? (
              <li>
                <a href={`mailto:${b.email}`}>{b.email}</a>
              </li>
            ) : null}
            {b.address ? <li>{b.address}</li> : null}
            {hours ? <li>{hours}</li> : null}
            <li>
              <a href={href('/quote/')}>Request a quote</a>
            </li>
          </ul>
        </div>
        {data.areas.length ? (
          <div>
            <h2 className="footer-heading">Areas</h2>
            <ul className="footer-list footer-list--areas">
              {data.areas.map((a) => (
                <li key={a.name}>{a.name}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <div>
          <h2 className="footer-heading">Pages</h2>
          <ul className="footer-list">
            <li>
              <a href={href('/services/')}>Services</a>
            </li>
            {data.projects.length ? (
              <li>
                <a href={href('/projects/')}>Projects</a>
              </li>
            ) : null}
            <li>
              <a href={href('/about/')}>About</a>
            </li>
            <li>
              <a href={href('/areas/')}>Areas</a>
            </li>
            <li>
              <a href={href('/contact/')}>Contact</a>
            </li>
            <li>
              <a href={href('/privacy/')}>Privacy and your request</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-base">
        <p>© {b.name}</p>
        {legal ? <p>{legal}</p> : null}
        {instagram ? (
          <p>
            <a href={instagram} rel="me noopener">
              Instagram
            </a>
          </p>
        ) : null}
        {flag(data.values, 'footer.ownerLink') ? (
          <p>
            <a href={href('/admin/')} rel="nofollow">
              Owner sign-in
            </a>
          </p>
        ) : null}
      </div>
    </footer>
  );
}
