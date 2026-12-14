import { Dashboard, Reminder } from '@/components/site/demo';
import { WebExample } from '@/components/site/web-example';
import { LocalSearch } from './local-search';
export function ServiceExample({ slug }: { slug: string }) {
  if (slug === 'sites-web') return <WebExample />;
  return (
    <div className="service-example">
      <p>
        Démonstration fictive ·{' '}
        {slug === 'solutions-metier'
          ? 'Terminez une intervention'
          : slug === 'automatisation'
            ? 'Choisissez un délai de relance'
            : 'Comparez les deux fiches'}
      </p>
      {slug === 'solutions-metier' ? (
        <Dashboard />
      ) : slug === 'automatisation' ? (
        <Reminder />
      ) : (
        <LocalSearch />
      )}
    </div>
  );
}
