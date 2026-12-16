import Icon from './Icon.jsx';
import { SITE } from '../../data/site.js';

/** Bandeau de réassurance affiché sous le haut de la page d'accueil. */

const ITEMS = [
  { icon: 'shield', title: 'Compatibilité vérifiée', text: 'Contrôle par immatriculation ou VIN avant toute commande.' },
  { icon: 'wrench', title: 'Pose par un professionnel', text: 'Intervention par un technicien habilité haute tension.' },
  { icon: 'document', title: 'Devis clair et sans engagement', text: 'Prix, garantie et délai indiqués avant de vous engager.' },
  { icon: 'truck', title: 'Partout en France', text: 'Livraison ou retrait, selon votre adresse.' },
];

const CSS = `
.trustbar { background: var(--surface); border-bottom: 1px solid var(--line); }
.trustbar__grid {
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0;
  padding-top: 22px; padding-bottom: 22px;
}
.trustbar__item { display: flex; gap: 12px; align-items: flex-start; padding: 6px 18px; }
.trustbar__item + .trustbar__item { border-left: 1px solid var(--line); }
.trustbar__icon {
  flex: none; width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center;
  background: var(--accent-soft); color: var(--accent);
}
.trustbar__item strong { display: block; color: var(--ink); font-size: var(--fs-sm); }
.trustbar__item span { display: block; color: var(--muted); font-size: var(--fs-xs); line-height: 1.45; }
.trustbar__google {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px 14px;
  padding: 12px 0 18px; font-size: var(--fs-sm); color: var(--muted);
}
.trustbar__google a { font-weight: 700; color: var(--accent); }
@media (max-width: 960px) {
  .trustbar__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 14px; }
  .trustbar__item:nth-child(3) { border-left: 0; }
}
@media (max-width: 560px) {
  .trustbar__grid { grid-template-columns: minmax(0, 1fr); }
  .trustbar__item { padding: 4px 0; }
  .trustbar__item + .trustbar__item { border-left: 0; }
}
`;

export default function TrustBar() {
  const { listingName, listingUrl } = SITE.google;
  return (
    <section className="trustbar" aria-label="Nos engagements">
      <style>{CSS}</style>
      <div className="container trustbar__grid">
        {ITEMS.map((it) => (
          <div className="trustbar__item" key={it.title}>
            <span className="trustbar__icon" aria-hidden="true">
              <Icon name={it.icon} size={20} />
            </span>
            <div>
              <strong>{it.title}</strong>
              <span>{it.text}</span>
            </div>
          </div>
        ))}
      </div>
      {listingUrl && (
        <div className="container trustbar__google">
          <span>Découvrez les avis de nos clients sur Google</span>
          <a href={listingUrl} target="_blank" rel="noopener noreferrer">
            Voir les avis {listingName ? `« ${listingName} »` : ''}
          </a>
        </div>
      )}
    </section>
  );
}
