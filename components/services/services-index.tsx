import Link from 'next/link';
import { SERVICES } from '@/lib/services-data';
import { ServiceExample } from './service-example';
import { ServiceTabs } from './service-tabs';

export function ServicesIndex({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section className="expertise" id="expertises">
      <div className="wrap">
        <Heading>Nos expertises.</Heading>
        <ServiceTabs labels={SERVICES.map((s) => s.tab)}>
          {SERVICES.map(({ slug, name, short }) => (
            <div className="presentation" key={slug}>
              <div>
                <h3>{name}</h3>
                <p>{short}</p>
                <Link
                  prefetch={false}
                  href={'/services/' + slug}
                  className="action"
                  aria-label={'Découvrir — ' + name}
                >
                  Découvrir
                </Link>
              </div>
              <ServiceExample slug={slug} />
            </div>
          ))}
        </ServiceTabs>
        {standalone && (
          <Link className="under" href="/realisations">
            Toutes les démonstrations
          </Link>
        )}
      </div>
    </section>
  );
}
