import { BRAND } from '../data/brand';
import { Link } from 'react-router';
import { services } from '../data/services';
import { nav, site } from '../data/site';

const item = 'inline-block py-1.5 text-linen/85 underline-offset-4 hover:text-paper hover:underline';

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-paper">
      <div className="shell grid gap-x-10 gap-y-14 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-24">
        <div className="sm:col-span-2 lg:col-span-4">
          <p className="font-display text-5xl leading-none font-medium tracking-tight">{BRAND}</p>
          <p className="mt-8 max-w-md text-linen/85">{site.description}</p>
        </div>
        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="mb-4 font-label text-xl tracking-normal">Explore</h2>
          <ul>{nav.map((n) => <li key={n.to}><Link to={n.to} className={item}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Services" className="lg:col-span-2">
          <h2 className="mb-4 font-label text-xl tracking-normal">Services</h2>
          <ul>{services.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className={item}>{s.name}</Link></li>)}</ul>
        </nav>
        <div className="lg:col-span-4">
          <h2 className="mb-4 font-label text-xl tracking-normal">Studio</h2>
          <address className="not-italic">
            <a href={`mailto:${site.email}`} className={`${item} break-all`}>{site.email}</a><br />
            <a href={site.phone.href} className={item}>{site.phone.display}</a>
            <p className="py-1.5 text-linen/85">{site.location}</p>
            <p className="py-1.5 text-linen/85">{site.hours}</p>
          </address>
          <ul className="mt-4 flex gap-6">
            <li><a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className={item}>Instagram</a></li>
            <li><a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className={item}>Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-paper/15 py-6 pr-24 text-sm text-linen/85">
        <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
        <Link to="/privacy-policy" className="underline-offset-4 hover:underline">Privacy Policy</Link>
      </div>
    </footer>
  );
}
