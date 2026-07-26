import "./cookiesAbout.css";

import { useState } from "react";
import { FaGreaterThan } from "react-icons/fa";
import { LiaCookieSolid } from "react-icons/lia";
import { Link } from "react-router-dom";

import titleUnderline from "../img/title-underline.png";

import {
  deleteAnalyticsCookies,
  getCookieConsent,
  setCookieConsent,
} from "../../lib/cookieConsent";

export default function CookiesAbout() {
  const [savedConsent, setSavedConsent] = useState(() => getCookieConsent());

  const [selectedConsent, setSelectedConsent] = useState(
    () => getCookieConsent() === "granted",
  );

  const hasUnsavedChanges = selectedConsent !== (savedConsent === "granted");

  function handleToggle() {
    setSelectedConsent((current) => !current);
  }

  function handleSave() {
    const newConsent = selectedConsent ? "granted" : "denied";

    if (newConsent === "denied") {
      window.gtag?.("consent", "update", {
        analytics_storage: "denied",
      });

      deleteAnalyticsCookies();
    }

    setCookieConsent(newConsent);
    setSavedConsent(newConsent);
  }

  return (
    <>
      <section
        className="cookies-about-container"
        id="cookies"
        aria-labelledby="cookie-settings-heading"
      >
        <div className="cookies-box">
          <div className="cookies-box-text">
            <h2 id="cookie-settings-heading">Štatistické cookies</h2>

            <p>
              Štatistické cookies uchovávajú anonymné dáta, ktoré nám pomáhajú
              lepšie pochopiť návštevnosť našej stránky.
            </p>
          </div>

          <div className="toggle-btn-container">
            <label className="toggle-container">
              <span className="sr-only">Povoliť štatistické cookies</span>

              <input
                id="analytics-cookie-toggle"
                type="checkbox"
                checked={selectedConsent}
                onChange={handleToggle}
                aria-describedby="analytics-cookie-description"
              />

              <span
                className={selectedConsent ? "toggle toggled" : "toggle"}
                aria-hidden="true"
              />
            </label>
          </div>
        </div>

        <p id="analytics-cookie-description" className="sr-only">
          Zapnutím tejto možnosti povolíte analytické cookies Google Analytics.
        </p>

        <button
          type="button"
          className="toggle-btn"
          onClick={handleSave}
          disabled={!hasUnsavedChanges}
        >
          Uložiť preferenciu
          <FaGreaterThan className="fa-icon" aria-hidden="true" />
        </button>

        {savedConsent && (
          <p className="cookie-settings-status" aria-live="polite">
            Aktuálne nastavenie:{" "}
            <strong>
              {savedConsent === "granted"
                ? "štatistické cookies sú povolené"
                : "štatistické cookies sú zakázané"}
            </strong>
          </p>
        )}
      </section>

      <div className="cookies-info">
        <div className="cookies-info-top">
          <h1 className="cookies-headline">
            Informácie o spracúvaní súborov cookies
          </h1>
          <img
            className="title-underline"
            src={titleUnderline}
            alt="Title Underline"
          />

          <p className="cookies-info-text">
            V zmysle Nariadenia Európskeho parlamentu a Rady (EÚ) 2016/679 z 27.
            apríla 2016 o ochrane fyzických osôb pri spracúvaní osobných údajov,
            ktorým sa zrušuje smernica 95/46/ES (ďalej len „všeobecné nariadenie
            o ochrane údajov“), a zákona č. 18/2018 Z. z. o ochrane osobných
            údajov a o zmene a doplnení niektorých zákonov uvádzame, že naša
            webová stránka{" "}
            <a href="https://www.lekarenvitalis.sk/"> www.lekarenvitalis.sk </a>{" "}
            používa technológiu cookies. Webová stránka používa iba nevyhnutné
            technické cookies a štatistické cookies služby Google Analytics 4.
          </p>
        </div>

        <div className="cookies-info-center">
          <div className="cookies-info-left">
            <div className="coo">
              <h2 className="cookies-sub-headline">Čo je to Cookie?</h2>
              <LiaCookieSolid className="cookie-icon" />
            </div>
            <p>
              Cookie je krátky textový súbor, ktorý sa po navštívení našej
              webovej stránky uloží do počítača alebo iného zariadenia. Webovým
              stránkam umožňuje napríklad zapamätať si informácie o návšteve,
              preferovaný jazyk a ďalšie nastavenia.
            </p>
            {/* <LiaCookieSolid className="cookie-icon-right" /> */}
            <h2 className="cookies-sub-headline">
              Naša webová stránka využíva nasledovné cookies:
            </h2>
            <p>
              Analytické cookies slúžia na zber štatistických údajov o používaní
              webovej stránky www.lekarenvitalis.sk spoločnosti LEKAMED, spol. s
              r.o. Analytické cookies sa ukladajú až po udelení súhlasu
              prostredníctvom cookie lišty. Svoj súhlas môžete kedykoľvek zmeniť
              alebo odvolať prostredníctvom nastavení cookies. Štatistické
              cookies nám neumožňujú priamo identifikovať konkrétnu fyzickú
              osobu a slúžia výlučne na vyhodnocovanie návštevnosti webovej
              stránky.
            </p>
          </div>

          <div className="cookies-info-right">
            <h3>1. Identifikačné a kontaktné údaje prevádzkovateľa</h3>
            <p>
              Prevádzkovateľom osobných údajov je LEKAMED, spol. s r.o., so
              sídlom Trhová 4, 917 01 Trnava, IČO: 36 737 607, zapísaná v
              Obchodnom registri Okresného súdu Trnava, oddiel: Sro, vložka č.:
              19615/T (ďalej len „prevádzkovateľ“).
            </p>

            <h3>
              2. Účel spracúvania osobných údajov, na ktorý sú osobné údaje
              určené:
            </h3>

            <p>
              Prevádzkovateľ používa na tejto webovej stránke súbory cookies na
              meranie návštevnosti a získavanie informácií o používaní webovej
              stránky.
            </p>

            <p>
              Analytické cookies môžu zaznamenávať napríklad navštívené stránky,
              čas strávený na stránke alebo technické informácie o zariadení.
            </p>

            <h2>Právny základ spracúvania</h2>

            <p>
              Analytické cookies sa používajú výlučne na základe súhlasu
              návštevníka podľa čl. 6 ods. 1 písm. a) GDPR.
            </p>

            <h3>3. Identifikácia príjemcu</h3>
            <p>
              Príjemcom údajov získaných prostredníctvom analytických cookies
              je:
            </p>

            <address class="address">
              Google Ireland Limited
              <br />
              Gordon House
              <br />
              Barrow Street
              <br />
              Dublin 4<br />
              Írsko
            </address>
          </div>
        </div>
      </div>

      <section
        className="cookie-types-section"
        aria-labelledby="cookie-types-heading"
      >
        {" "}
        <h2 id="cookie-types-heading" className="cookie-types-heading">
          {" "}
          Druhy spracúvaných cookies{" "}
        </h2>{" "}
        <div className="table-container">
          {" "}
          <table className="cookie-table">
            {" "}
            <caption className="sr-only">
              {" "}
              Prehľad analytických cookies používaných na webovej stránke{" "}
            </caption>{" "}
            <thead>
              {" "}
              <tr>
                {" "}
                <th scope="col">Názov</th> <th scope="col">Typ</th>{" "}
                <th scope="col">Účel</th> <th scope="col">Exspirácia</th>{" "}
                <th scope="col">Poskytovateľ</th>{" "}
                <th scope="col">Odkaz</th>{" "}
              </tr>{" "}
            </thead>{" "}
            <tbody>
              {" "}
              <tr>
                {" "}
                <td>Google Analytics</td> <td>Štatistické</td>{" "}
                <td>
                  {" "}
                  Získavanie štatistických údajov o používaní webovej
                  stránky.{" "}
                </td>{" "}
                <td>
                  {" "}
                  Podľa typu cookie, najviac 14 mesiacov v rámci nastavenia
                  služby Google Analytics.{" "}
                </td>{" "}
                <td>
                  {" "}
                  Google Ireland Limited, Gordon House, Barrow Street, Dublin 4,
                  Írsko{" "}
                </td>{" "}
                <td>
                  {" "}
                  <a
                    href="https://support.google.com/analytics/topic/2919631?hl=sk"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {" "}
                    Informácie o ochrane súkromia Google Analytics{" "}
                  </a>{" "}
                </td>{" "}
              </tr>{" "}
            </tbody>{" "}
          </table>{" "}
        </div>{" "}
        <p className="cookies-updated">
          {" "}
          Posledná aktualizácia: 24.07.2026{" "}
        </p>{" "}
      </section>
    </>
  );
}
