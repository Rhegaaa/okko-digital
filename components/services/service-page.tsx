import Link from 'next/link';
import { ServiceExample } from './service-example';
import { ArrowUpRight, ArrowRight, MessageCircleMore } from 'lucide-react';
import type { ServiceData } from '@/lib/services-data';
export function ServicePage({ service: s, others }: { service: ServiceData; others: ServiceData[] }) {
  return (
    <article className="wrap">
      <div className="split">
        <div>
          <Link className="under" href="/services">
            Toutes les expertises
          </Link>
          <h1>{s.name}</h1>
          <p className="intro">{s.lead}</p>
          <Link className="action" href={'/contact?projet=' + s.serviceType}>
            <span className="action-icon">
              <MessageCircleMore aria-hidden="true" />
            </span>
            {s.cta}
          </Link>
        </div>
        <ServiceExample slug={s.slug} />
      </div>
      <div className="story">
        <h2>{s.example}</h2>
        <div>
          {s.steps.map(([title, text]) => (
            <section key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </section>
          ))}
          <details>
            <summary>{s.question}</summary>
            <p>{s.answer}</p>
          </details>
          <Link
            href={s.slug === 'automatisation' ? '/realisations#relances' : '/realisations'}
            className="under"
          >
            Explorer les démonstrations <ArrowRight />
          </Link>
        </div>
      </div>
      <nav className="others" aria-label="Autres expertises">
        {others.map((o) => (
          <Link className="under" key={o.slug} href={'/services/' + o.slug}>
            {o.name}
            <ArrowUpRight />
          </Link>
        ))}
      </nav>
    </article>
  );
}
