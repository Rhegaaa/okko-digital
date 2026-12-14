import Link from 'next/link';
import { ArrowUpRight, Laptop, Globe2, ChartNoAxesColumn, Layers } from 'lucide-react';
import { SERVICES } from '@/lib/services-data';
const icons = [Laptop, Globe2, ChartNoAxesColumn, Layers];
export function ServicesIndex({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section className="wrap expertise" id="expertises">
      <Heading>Nos expertises</Heading>
      {standalone && (
        <p className="intro">
          Vous souhaitez attirer plus de clients ou mieux gérer les demandes qui arrivent déjà ? Choisissez le
          sujet qui vous concerne aujourd’hui.
        </p>
      )}
      {SERVICES.map(({ slug, name, short }, i) => {
        const Icon = icons[i];
        return (
          <Link prefetch={false} key={slug} href={'/services/' + slug} className="expert-row">
            <Icon strokeWidth={1.35} />
            <strong>{name}</strong>
            <span>{short}</span>
            <ArrowUpRight />
          </Link>
        );
      })}
    </section>
  );
}
