import { live } from '@/lib/environment';
import Link from 'next/link';
import { SITE } from '@/lib/constants';
import { SERVICES } from '@/lib/services-data';
import { Consent } from './consent';

export function SiteFooter({ ga }: { ga?: string }) {
  return (
    <footer className="foot">
      <div className="closing wrap">
        <h2>Parlons de votre projet.</h2>
        <Link prefetch={false} href="/contact" className="action">
          Prendre contact
        </Link>
      </div>
      <div className="foot-nav">
        <div className="wrap">
          <div className="address">
            <div>
              <Link prefetch={false} href="/" translate="no">
                OKKO Digital
              </Link>
              <a href={'tel:' + SITE.phone}>{SITE.phoneLabel}</a>
              <a href={'mailto:' + SITE.email}>{SITE.email}</a>
              <Link prefetch={false} href="/a-propos">
                Savigny, Haute-Savoie
              </Link>
            </div>
            <nav aria-label="Expertises du studio">
              {SERVICES.map(({ name, slug }) => (
                <Link key={slug} prefetch={false} href={'/services/' + slug}>
                  {name}
                </Link>
              ))}
            </nav>
            <nav aria-label="Navigation du pied de page">
              <Link prefetch={false} href="/realisations">
                Démonstrations
              </Link>
              <Link prefetch={false} href="/a-propos">
                Le studio
              </Link>
              <Link href="/services#tarifs">Tarifs</Link>
              <Link href="/services#projets">Métiers et secteurs</Link>
              <Link prefetch={false} href="/guides">
                Guides Google
              </Link>
              <Link prefetch={false} href="/contact">
                Contact
              </Link>
            </nav>
          </div>
          <div className="fine">
            <Link prefetch={false} href="/" translate="no">
              © OKKO Digital
            </Link>
            <Link prefetch={false} href="/mentions-legales">
              Mentions légales
            </Link>
            <Link prefetch={false} href="/confidentialite">
              Confidentialité
            </Link>
            <Link prefetch={false} href="/cookies">
              Cookies
            </Link>
            {live && (
              <Link prefetch={false} rel="nofollow" href="/control">
                Espace admin
              </Link>
            )}
            {ga && <Consent id={ga} />}
          </div>
        </div>
      </div>
    </footer>
  );
}
