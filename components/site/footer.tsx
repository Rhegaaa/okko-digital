import { live } from '@/lib/environment';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '@/lib/constants';
import { Consent } from './consent';

export function SiteFooter({ ga }: { ga?: string }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <Link prefetch={false} href="/contact" className="closing">
          Parlons de votre projet. <ArrowUpRight />
        </Link>
        <div className="address">
          <a href={'mailto:' + SITE.email}>{SITE.email}</a>
          <Link prefetch={false} href="/a-propos">
            Savigny, Haute-Savoie
          </Link>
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
            <a rel="nofollow" href="/control">
              Espace admin
            </a>
          )}
          {ga && <Consent id={ga} />}
        </div>
      </div>
    </footer>
  );
}
