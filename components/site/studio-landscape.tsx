import Image from 'next/image';
import Link from 'next/link';

export function StudioLandscape({ detail = false }: { detail?: boolean }) {
  const Heading = detail ? 'h1' : 'h2';
  return (
    <section className="region">
      <picture>
        <source media="(max-width: 700px)" srcSet="/images/relief-small.webp" />
        <Image
          unoptimized
          src="/images/relief.webp"
          alt=""
          width={1706}
          height={922}
          loading={detail ? 'eager' : 'lazy'}
        />
      </picture>
      <div className="wrap">
        <Heading>
          Un studio indépendant <span>en Haute‑Savoie.</span>
        </Heading>
        <p>
          {detail
            ? 'Je suis Lorenzo Catenaccio, fondateur d’OKKO Digital à Savigny. Je conçois des sites et des logiciels pour les artisans, les commerces et les PME.'
            : 'À Savigny, vous travaillez directement avec Lorenzo, de la première esquisse à la mise en ligne.'}
        </p>
        <Link prefetch={false} className="action" href={detail ? '/contact' : '/a-propos'}>
          {detail ? 'Écrire à Lorenzo' : 'Découvrir le studio'}
        </Link>
      </div>
    </section>
  );
}
