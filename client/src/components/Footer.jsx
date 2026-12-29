import { Clock, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { assets, navItems, schoolConfig } from '../config/school';
import { Container, TreeWatermark } from './Primitives';

const linkHoverClass = 'transition-colors duration-200 hover:text-white';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest-900 text-white/75">
      <TreeWatermark className="-bottom-20 -right-16 hidden w-96 text-white/[0.05] md:block" />

      <Container className="relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.4fr] lg:gap-16 lg:py-20">
        <div>
          <a href="#home" aria-label={`${schoolConfig.fullName} — back to top`} className="inline-block">
            <img src={assets.logoWhite} alt={schoolConfig.fullName} width={900} height={301} className="h-14 w-auto" />
          </a>
          <p className="mt-6 max-w-xs text-justify text-sm leading-relaxed">
            {schoolConfig.tagline}. A co-educational CBSE school managed by {schoolConfig.managedBy}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={linkHoverClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Visit &amp; Contact
          </h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {schoolConfig.address.street}, {schoolConfig.address.area}, {schoolConfig.address.city}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
              <span>
                {schoolConfig.phones.map((phone, idx) => (
                  <span key={phone.href}>
                    {idx > 0 && ' / '}
                    <a href={phone.href} className={linkHoverClass}>
                      {phone.display}
                    </a>
                  </span>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
              <a href={`mailto:${schoolConfig.email}`} className={linkHoverClass}>
                {schoolConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Globe className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
              <a href={schoolConfig.website.href} target="_blank" rel="noopener noreferrer" className={linkHoverClass}>
                {schoolConfig.website.display}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
              <span>Admission Office: {schoolConfig.officeHours}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} {schoolConfig.fullName}. Managed by {schoolConfig.managedBy}.
          </p>
        </Container>
      </div>
    </footer>
  );
}
