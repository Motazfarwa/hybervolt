import { Link, useLocation } from 'react-router';
import Seo from '../seo/Seo.jsx';
import Icon from '../components/ui/Icon.jsx';

/** Page affichée après l'envoi d'une demande de devis (adresse : /devis/merci/). */

const STEPS = [
  { icon: 'document', title: 'Étude de votre demande', text: 'Un conseiller vérifie la compatibilité avec votre véhicule.' },
  { icon: 'phone', title: 'Prise de contact', text: 'Nous vous rappelons ou vous écrivons très rapidement.' },
  { icon: 'euro', title: 'Votre devis détaillé', text: 'Prix, délai et garantie : tout est clair avant de vous engager.' },
];

const CSS = `
.thanks { padding: clamp(40px, 7vw, 88px) 0 clamp(56px, 8vw, 104px); }
.thanks__card {
  max-width: 760px; margin: 0 auto; background: var(--surface);
  border: 1px solid var(--line); border-radius: var(--radius-lg);
  box-shadow: var(--shadow); overflow: hidden;
}
.thanks__top {
  text-align: center; padding: clamp(32px, 5vw, 48px) clamp(20px, 5vw, 48px) 28px;
  background: linear-gradient(180deg, var(--accent-soft), var(--surface));
}
.thanks__badge {
  width: 72px; height: 72px; margin: 0 auto 20px; border-radius: 50%;
  display: grid; place-items: center; color: #fff; background: var(--accent);
  box-shadow: 0 0 0 10px rgb(11 122 110 / 0.12);
}
.thanks__eyebrow {
  display: inline-block; margin-bottom: 10px; font-size: var(--fs-xs); font-weight: 700;
  letter-spacing: .08em; text-transform: uppercase; color: var(--accent);
}
.thanks__title { margin: 0 0 12px; font-size: var(--fs-2xl); line-height: 1.15; color: var(--ink); }
.thanks__lead { margin: 0 auto; max-width: 54ch; font-size: var(--fs-md); color: var(--muted); }
.thanks__body { padding: 8px clamp(20px, 5vw, 48px) clamp(28px, 5vw, 40px); }
.thanks__summary {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin: 0 0 32px;
}
.thanks__item {
  padding: 14px 18px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface-2);
}
.thanks__item dt { font-size: var(--fs-xs); color: var(--muted); margin-bottom: 4px; }
.thanks__item dd { margin: 0; font-weight: 700; color: var(--ink); overflow-wrap: anywhere; }
.thanks__ref { font-variant-numeric: tabular-nums; letter-spacing: .04em; color: var(--accent) !important; }
.thanks__h2 { margin: 0 0 16px; font-size: var(--fs-lg); color: var(--ink); }
.thanks__steps { list-style: none; margin: 0 0 32px; padding: 0; display: grid; gap: 14px; }
.thanks__step { display: flex; gap: 14px; align-items: flex-start; }
.thanks__step-icon {
  flex: none; width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center;
  color: var(--accent); background: var(--accent-soft);
}
.thanks__step strong { display: block; color: var(--ink); }
.thanks__step span { font-size: var(--fs-sm); color: var(--muted); }
.thanks__tip {
  display: flex; gap: 10px; align-items: flex-start; margin: 0 0 28px; padding: 14px 16px;
  border-radius: var(--radius); background: var(--paper); font-size: var(--fs-sm); color: var(--text);
}
.thanks__tip svg { flex: none; color: var(--accent); margin-top: 2px; }
.thanks__actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
@media (max-width: 560px) { .thanks__actions .btn { flex: 1 1 100%; justify-content: center; } }
`;

export default function QuoteThanks() {
  const location = useLocation();
  const ref = new URLSearchParams(location.search).get('ref');
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem('thanks') || 'null'); } catch { /* page pré-rendue ou stockage bloqué */ }
  const state = { ...(saved && (!ref || saved.reference === ref) ? saved : {}), ...(location.state || {}), ...(ref ? { reference: ref } : {}) };
  const reference = state?.reference;
  const firstName = state?.firstName;
  const vehicle = state?.vehicle;
  const date = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <Seo title="Demande de devis enregistrée" description="Votre demande de devis a bien été enregistrée." path="/devis/merci/" noindex />
      <style>{CSS}</style>

      <section className="container thanks">
        <div className="thanks__card">
          <div className="thanks__top">
            <div className="thanks__badge" aria-hidden="true">
              <Icon name="check" size={34} />
            </div>
            <span className="thanks__eyebrow">Demande de devis confirmée</span>
            <h1 className="thanks__title">
              Merci{firstName ? ` ${firstName}` : ''}, votre demande de devis a bien été enregistrée
            </h1>
            <p className="thanks__lead">
              Nous avons bien reçu votre demande. Un conseiller l’étudie et revient vers vous dans les plus brefs délais.
            </p>
          </div>

          <div className="thanks__body">
            <dl className="thanks__summary">
              {reference && (
                <div className="thanks__item">
                  <dt>Référence</dt>
                  <dd className="thanks__ref">{reference}</dd>
                </div>
              )}
              {vehicle && (
                <div className="thanks__item">
                  <dt>Véhicule</dt>
                  <dd>{vehicle}</dd>
                </div>
              )}
              <div className="thanks__item">
                <dt>Date de la demande</dt>
                <dd>{date}</dd>
              </div>
            </dl>

            <h2 className="thanks__h2">Les prochaines étapes</h2>
            <ol className="thanks__steps">
              {STEPS.map((s) => (
                <li className="thanks__step" key={s.title}>
                  <span className="thanks__step-icon" aria-hidden="true">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <div>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </div>
                </li>
              ))}
            </ol>

            <p className="thanks__tip">
              <Icon name="info" size={18} />
              <span>
                Gardez votre carte grise à portée de main{reference ? ` et notez votre référence ${reference}` : ''} : cela nous permet de
                confirmer rapidement la compatibilité de la batterie.
              </span>
            </p>

            <div className="thanks__actions">
              <Link className="btn btn--primary" to="/">Retour à l’accueil</Link>
              <Link className="btn btn--secondary" to="/batterie-hybride/">Voir le catalogue</Link>
              <Link className="btn btn--secondary" to="/devis/">Nouvelle demande</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
