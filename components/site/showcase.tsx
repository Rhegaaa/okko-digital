import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/db';
import { isolated } from '@/lib/environment';
import { Dashboard, Reminder } from './demo';

export function Examples() {
  return (
    <>
      <section className="examples">
        <div className="wrap presentation">
          <div>
            <h2>Une tournée, un seul planning.</h2>
            <p>
              Terminez une intervention. Le bureau voit aussitôt ce qu’il reste à faire, sans rappeler le
              technicien.
            </p>
            <Link prefetch={false} href="/services/solutions-metier" className="under">
              Logiciels sur mesure
            </Link>
          </div>
          <Dashboard />
        </div>
      </section>
      <section className="wrap presentation reverse" id="relances">
        <div>
          <h2>Relancer au bon moment.</h2>
          <p>
            Choisissez un délai. Seuls les devis en attente donnent lieu à un brouillon. Aucun e-mail ne part.
          </p>
          <Link prefetch={false} href="/services/automatisation" className="under">
            Automatisation et IA
          </Link>
        </div>
        <Reminder />
      </section>
    </>
  );
}

export async function Showcase({ limit }: { limit?: number }) {
  if (isolated) return null;
  const rows = await prisma.showcase
    .findMany({
      where: { published: true },
      orderBy: [{ position: 'asc' }, { createdAt: 'desc' }],
      take: limit,
    })
    .catch(() => {
      console.warn('showcase.unavailable');
      return [];
    });
  if (!rows.length) return null;
  return (
    <section className="wrap portfolio">
      <h2>Réalisations</h2>
      {rows.map((item) => (
        <article key={item.id} id={item.id} className="story">
          <div>
            {item.imageUrl && /^(https:\/\/|\/images\/)/.test(item.imageUrl) && (
              <Image width={720} height={500} unoptimized src={item.imageUrl} alt={item.title} />
            )}
          </div>
          <div>
            <p>{[item.clientName, item.year].filter(Boolean).join(' · ')}</p>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <p>{item.description}</p>
            {item.url && /^https?:\/\//.test(item.url) && (
              <a className="under" href={item.url} rel="noreferrer">
                Voir le projet
              </a>
            )}
          </div>
        </article>
      ))}
      {limit && (
        <Link prefetch={false} className="under" href="/realisations">
          Toutes les réalisations
        </Link>
      )}
    </section>
  );
}
