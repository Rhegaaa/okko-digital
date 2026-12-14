import Image from 'next/image';

// Two views of one fictional design, rendered with real typography.
export function WebExample() {
  return (
    <figure className="web-example">
      <div className="devices" aria-hidden="true">
        {['laptop', 'phone'].map((device) => (
          <div className={device} key={device}>
            <div className="chalet">
              <Image src="/images/chalet.webp" alt="" width={1250} height={703} unoptimized loading="eager" />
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
          </div>
        ))}
      </div>
      <figcaption>Maquette fictive · Site d’un atelier d’architecture sur ordinateur et mobile</figcaption>
    </figure>
  );
}
