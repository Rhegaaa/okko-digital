import { MarketLinks, ContactLinks } from '@/components/site/markets';
import Link from 'next/link';
import { ServiceExample } from './service-example';
import type { ServiceData } from '@/lib/services-data';
export function ServicePage({ service: s, others }: { service: ServiceData; others: ServiceData[] }) {
  return (
    <article className="service">
      <div className="wrap split">
        <div>
          <Link className="under" href="/services">
            Toutes les expertises
          </Link>
          <h1>{s.name}</h1>
          <p className="intro">{s.lead}</p>
          <Link className="action" href={'/contact?projet=' + s.serviceType}>
            {s.cta}
          </Link>
          <ContactLinks type={s.serviceType} subject={s.name} />
        </div>
        <ServiceExample slug={s.slug} />
      </div>
      <div className="service-body">
        <div className="wrap story">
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
            <details>
              <summary>{s.budget.question}</summary>
              <p>{s.budget.answer}</p>
              <Link className="under" href={'/contact?projet=' + s.serviceType}>
                Demander un devis
              </Link>
            </details>
            <Link
              href={s.slug === 'automatisation' ? '/realisations#relances' : '/realisations'}
              className="under"
            >
              Explorer les démonstrations
            </Link>
          </div>
        </div>
      </div>
      <section className="wrap related">
        <h2>Selon votre activité</h2>
        <MarketLinks service={s.slug} />
      </section>
      <nav className="wrap others" aria-label="Autres expertises">
        {others.map((o) => (
          <Link className="under" key={o.slug} href={'/services/' + o.slug}>
            {o.name}
          </Link>
        ))}
      </nav>
    </article>
  );
}
