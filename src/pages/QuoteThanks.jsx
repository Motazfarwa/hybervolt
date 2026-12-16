import { Link, useLocation } from 'react-router';
import Seo from '../seo/Seo.jsx';
import Icon from '../components/ui/Icon.jsx';

/** Page affichée après l'envoi d'une demande de devis (adresse : /devis/merci/). */
export default function QuoteThanks() {
  const { state } = useLocation();
  const reference = state?.reference;
  const firstName = state?.firstName;
  const vehicle = state?.vehicle;

  return (
    <>
      <Seo title="Merci pour votre demande de devis" description="Votre demande de devis a bien été envoyée." path="/devis/merci/" noindex />
      <div className="container page-hero">
        <h1>
          <Icon name="checkCircle" size={32} /> Merci{firstName ? ` ${firstName}` : ''}, votre demande de devis est envoyée
        </h1>
        <p className="lead">Notre équipe l’étudie et vous recontacte très rapidement par téléphone ou par e-mail.</p>
      </div>

      <section className="container" style={{ paddingBottom: 'clamp(48px, 7vw, 96px)' }}>
        <div className="card">
          {reference && (
            <p>
              Référence de votre demande : <strong>{reference}</strong>
            </p>
          )}
          {vehicle && <p>Véhicule concerné : {vehicle}</p>}
          <p>Pensez à garder votre carte grise à portée de main : elle nous permet de confirmer la compatibilité de la batterie.</p>
          <div className="not-found__actions">
            <Link className="btn btn--primary" to="/">Retour à l’accueil</Link>
            <Link className="btn btn--secondary" to="/batterie-hybride/">Voir le catalogue</Link>
            <Link className="btn btn--secondary" to="/devis/">Faire une autre demande</Link>
          </div>
        </div>
      </section>
    </>
  );
}
