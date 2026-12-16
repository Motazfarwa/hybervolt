import { Link } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import { Value } from '../components/ui/Pending.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import { SITE } from '../data/site.js';

const CRUMBS = [
  { label: 'Accueil', to: '/' },
  { label: 'Contact', to: '/contact/' },
];

export default function Contact() {
  const { phone, phoneDisplay, email, address, hours } = SITE.contact;
  return (
    <>
      <Seo
        title="Contacter HyberVolt"
        description="Une question sur une batterie hybride, une compatibilité ou une commande ? Contactez HyberVolt par formulaire. Réponse personnalisée."
        path="/contact/"
        jsonLd={[breadcrumbSchema(CRUMBS)]}
      />

      <div className="container page-hero">
        <Breadcrumbs items={CRUMBS} />
        <h1>Nous contacter</h1>
        <p className="lead">
          Pour une demande de prix, utilisez plutôt le <Link to="/devis/">formulaire de devis</Link> : il rassemble toutes les informations utiles sur
          votre véhicule.
        </p>
      </div>

      <section className="container" style={{ paddingBottom: 'clamp(48px, 7vw, 96px)' }}>
        <div className="contact-layout">
          <div className="card">
            <h2 style={{ fontSize: 'var(--fs-xl)' }}>Écrivez-nous</h2>
            <ContactForm />
          </div>
          <aside className="contact-aside">
            <div className="card">
              <h2 style={{ fontSize: '1.05rem' }}>Coordonnées</h2>
                            {phone && (
                <div className="contact-line">
                  <span className="icon-chip"><Icon name="phone" /></span>
                  <div><strong>Téléphone</strong><a href={`tel:${phone}`} data-track="phone_click">{phoneDisplay || phone}</a></div>
                </div>
              )}
              {email && (
                <div className="contact-line">
                  <span className="icon-chip"><Icon name="mail" /></span>
                  <div><strong>E-mail</strong><a href={`mailto:${email}`}>{email}</a></div>
                </div>
              )}
              {address && (
                <div className="contact-line">
                  <span className="icon-chip"><Icon name="pin" /></span>
                  <div><strong>Adresse</strong>{`${address.street}, ${address.postalCode} ${address.city}`}</div>
                </div>
              )}
              {hours && (
                <div className="contact-line">
                  <span className="icon-chip"><Icon name="clock" /></span>
                  <div><strong>Horaires</strong>{hours}</div>
                </div>
              )}
              <div className="contact-line">
                <span className="icon-chip"><Icon name="document" /></span>
                <div><strong>Devis personnalisé</strong><Link to="/devis/">Faire une demande de devis en ligne</Link></div>
                </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
