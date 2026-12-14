'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  return (
    <header
      className={'mast' + (path === '/' ? ' overlay' : '') + (open ? ' expanded' : '')}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          close();
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className="wrap mast-inner">
        <Link prefetch={false} href="/" className="brand" translate="no" onClick={close}>
          <Image
            src="/images/okko-encadre.png"
            sizes="160px"
            width={1254}
            height={1254}
            alt="OKKO Digital"
            fetchPriority="high"
          />
        </Link>
        <Link prefetch={false} href="/contact" className="contact-link" onClick={close}>
          Contact <ArrowUpRight size={18} />
        </Link>
        <button
          ref={toggle}
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-controls="main-nav"
          aria-expanded={open}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" aria-label="Navigation principale">
          {[
            ['/services', 'Expertises'],
            ['/realisations', 'Démonstrations'],
            ['/a-propos', 'Le studio'],
          ].map(([href, name]) => (
            <Link
              prefetch={false}
              href={href}
              key={href}
              aria-current={path === href ? 'page' : undefined}
              onClick={close}
            >
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
