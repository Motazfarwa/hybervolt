import { useEffect, useState } from 'react';
import { Link } from 'react-router';

/** Bandeau cookies (Consent Mode v2) : rien n'est mesuré tant que le visiteur n'a pas accepté. */
const KEY = 'hv_consent';

const CSS = `
.cookie-banner { position: fixed; z-index: 60; left: 16px; right: 16px; bottom: 16px; max-width: 560px; margin: 0 auto;
  padding: 18px 20px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-lg); box-shadow: var(--shadow); }
.cookie-banner p { margin: 0 0 14px; font-size: var(--fs-sm); color: var(--text); }
.cookie-banner__actions { display: flex; flex-wrap: wrap; gap: 10px; }
.cookie-banner__actions .btn { flex: 1 1 140px; justify-content: center; }
`;

function update(granted) {
  const v = granted ? 'granted' : 'denied';
  try { localStorage.setItem(KEY, v); } catch { /* stockage indisponible */ }
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
  }
}

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { setShow(!localStorage.getItem(KEY)); } catch { setShow(true); }
  }, []);
  if (!show) return null;
  const choose = (granted) => { update(granted); setShow(false); };
  return (
    <div className="cookie-banner" role="dialog" aria-label="Cookies">
      <style>{CSS}</style>
      <p>
        Nous utilisons des cookies pour mesurer l’efficacité de nos annonces. Vous pouvez accepter ou refuser.{' '}
        <Link to="/politique-de-confidentialite/">En savoir plus</Link>
      </p>
      <div className="cookie-banner__actions">
        <button type="button" className="btn btn--secondary btn--sm" onClick={() => choose(false)}>Refuser</button>
        <button type="button" className="btn btn--primary btn--sm" onClick={() => choose(true)}>Accepter</button>
      </div>
    </div>
  );
}
