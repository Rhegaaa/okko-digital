'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const key = 'okko-choice-v1';
function choice() {
  return document.cookie
    .split('; ')
    .find((s) => s.startsWith(key + '='))
    ?.split('=')[1];
}

export function Consent({ id }: { id: string }) {
  const [state, setState] = useState<string>();
  const dialog = useRef<HTMLDialogElement>(null);
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    function refresh() {
      const value = choice() || 'ask';
      if (value !== 'yes' && document.getElementById('okko-ga')) {
        Reflect.set(window, 'ga-disable-' + id, true);
        location.reload();
        return;
      }
      setState(value);
      if (value === 'yes' && !document.getElementById('okko-ga')) {
        const w = window as Window & { dataLayer?: unknown[] };
        const layer = (w.dataLayer ||= []);
        // gtag expects the arguments object, not a JSON array.
        function gtag(...args: unknown[]) {
          // eslint-disable-next-line prefer-rest-params -- gtag uses the native Arguments object
          if (args.length) layer.push(arguments);
        }
        gtag('js', new Date());
        gtag('config', id, {
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          cookie_expires: 15552000,
          cookie_update: false,
          cookie_domain: 'none',
        });
        const script = document.createElement('script');
        script.id = 'okko-ga';
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
        script.async = true;
        document.head.appendChild(script);
      }
    }
    refresh();
    function track(name: string) {
      if (choice() !== 'yes' || !document.getElementById('okko-ga')) return;
      const layer = (window as Window & { dataLayer?: unknown[] }).dataLayer;
      function event(...args: unknown[]) {
        // eslint-disable-next-line prefer-rest-params -- gtag uses the native Arguments object
        if (args.length) layer?.push(arguments);
      }
      event('event', name);
    }
    function lead() {
      track('generate_lead');
    }
    function measure(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link?.protocol === 'tel:') track('phone_click');
      if (link?.protocol === 'mailto:') track('email_click');
      if (link?.pathname === '/contact' && link.search.includes('rappel=oui')) track('callback_click');
      if (
        choice() !== 'yes' ||
        !(event.target instanceof Element) ||
        !event.target.closest('a[data-growth-cta]')
      )
        return;
      void fetch('/api/growthpilot/event', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event: 'CTA', path: location.pathname }),
      }).catch(() => {});
    }
    window.addEventListener('focus', refresh);
    document.addEventListener('click', measure);
    document.addEventListener('okko-lead', lead);
    return () => {
      window.removeEventListener('focus', refresh);
      document.removeEventListener('click', measure);
      document.removeEventListener('okko-lead', lead);
    };
  }, [id]);
  function decide(accepted: boolean) {
    const value = accepted ? 'yes' : 'no';
    document.cookie =
      key +
      '=' +
      value +
      '; Max-Age=15552000; Path=/; SameSite=Lax' +
      (location.protocol === 'https:' ? '; Secure' : '');
    if (!accepted) {
      Reflect.set(window, 'ga-disable-' + id, true);
      for (const token of document.cookie.split('; ')) {
        const name = token.split('=')[0];
        if (/^_ga($|_)/.test(name)) {
          for (const domain of ['', '; Domain=' + location.hostname, '; Domain=okko-digital.fr'])
            document.cookie = name + '=; Max-Age=0; Path=/' + domain;
        }
      }
    }
    dialog.current?.close();
    setEditing(false);
    setState(value);
    if (accepted || document.getElementById('okko-ga')) location.reload();
  }
  const content = (
    <>
      <h2>Mesure d’audience</h2>
      <p>
        Avec votre accord, Google Analytics mesure les visites et OKKO compte les clics vers le diagnostic et
        les demandes reçues. Votre choix est conservé 180 jours. <Link href="/cookies">En savoir plus</Link>
      </p>
      <div>
        <button onClick={() => decide(false)}>Refuser</button>
        <button onClick={() => decide(true)}>Accepter</button>
      </div>
    </>
  );
  return (
    <>
      <button
        onClick={() => {
          setEditing(true);
          dialog.current?.showModal();
        }}
      >
        Gérer les cookies
      </button>
      {state === 'ask' && !editing && (
        <aside aria-label="Choix des cookies" className="consent">
          {content}
        </aside>
      )}
      <dialog
        aria-label="Choix des cookies"
        ref={dialog}
        onClose={() => setEditing(false)}
        className="consent"
      >
        {content}
        <button onClick={() => dialog.current?.close()}>Fermer</button>
      </dialog>
    </>
  );
}
