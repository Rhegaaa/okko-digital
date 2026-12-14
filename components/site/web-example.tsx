import Image from 'next/image';

export function WebExample() {
  return (
    <figure className="web-example">
      <div className="chalet" aria-hidden="true">
        <Image src="/images/chalet.webp" alt="" width={1250} height={703} unoptimized />
        <div>
          <b>ÉCIME</b>
          <span>Projets　 Atelier　 Contact</span>
        </div>
        <strong>
          Habiter
          <br />
          <em>la montagne.</em>
        </strong>
        <small>Architecture bois　 /　 Haute-Savoie</small>
      </div>
      <figcaption>Maquette fictive d’un site d’architecture</figcaption>
    </figure>
  );
}
