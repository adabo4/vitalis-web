import "./cookieBanner.css";
import { HashLink } from "react-router-hash-link";

import { setCookieConsent } from "../../lib/cookieConsent";

export default function CookieBanner() {
  function handleConsentChange(status) {
    setCookieConsent(status);
  }

  return (
    <aside className="cookie-banner" aria-label="Nastavenia cookies">
      <div className="cookie-banner-text">
        <p>
          Pre lepší online zážitok používame súbory cookies. Nevyhnutné cookies
          sú potrebné na fungovanie stránky. Analytické cookies používame iba po
          udelení vášho súhlasu.
        </p>

        <p>
          <HashLink
            to="/cookies#cookies"
            smooth
            scroll={(element) =>
              element.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
          >
            Vlastné nastavenie <span>cookies</span>
          </HashLink>
        </p>
      </div>

      <div className="cookie-banner-buttons">
        <button
          type="button"
          className="decline-btn"
          onClick={() => handleConsentChange("denied")}
        >
          Zakázať
        </button>

        <button
          type="button"
          className="accept-btn"
          onClick={() => handleConsentChange("granted")}
        >
          Povoliť
        </button>
      </div>
    </aside>
  );
}
