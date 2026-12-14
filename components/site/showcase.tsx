import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, PanelsTopLeft, Workflow } from 'lucide-react';
import { prisma } from '@/lib/db';
import { isolated } from '@/lib/environment';
import { Dashboard, Reminder } from './demo';

export function Examples({ full = false }: { full?: boolean }) {
  return (
    <>
      <div className="examples">
        <div className="wrap demo-grid">
          <div>
            <p>Démonstration conceptuelle</p>
            <h2>Une journée sur le terrain.</h2>
            <p>
              Terminez une intervention dans le planning. Le bureau voit aussitôt ce qu’il reste à faire, sans
              avoir à rappeler le technicien. Les données sont fictives.
            </p>
            <Link
              prefetch={false}
              href={full ? '/services/solutions-metier' : '/realisations'}
              className="action"
            >
              <span className="action-icon">
                <PanelsTopLeft aria-hidden="true" />
              </span>
              {full ? 'Les logiciels sur mesure' : 'Voir les démonstrations'}
            </Link>
          </div>
          <Dashboard />
        </div>
      </div>
      {full && (
        <div className="wrap demo-grid" id="relances">
          <div>
            <p>Démonstration conceptuelle</p>
            <h2>Le bon moment pour relancer.</h2>
            <p>
              Choisissez un délai et préparez les relances en un clic. Le devis déjà accepté est écarté pour
              éviter de solliciter à nouveau votre client. Aucun e-mail ne part.
            </p>
            <Link prefetch={false} href="/services/automatisation" className="action">
              <span className="action-icon">
                <Workflow aria-hidden="true" />
              </span>
              Automatiser une tâche
            </Link>
          </div>
          <Reminder />
        </div>
      )}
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
    <section className="wrap expertise">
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
                <ArrowUpRight />
              </a>
            )}
          </div>
        </article>
      ))}
      {limit && (
        <Link prefetch={false} className="under" href="/realisations">
          Toutes les réalisations <ArrowUpRight />
        </Link>
      )}
    </section>
  );
}
