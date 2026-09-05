import TopNav from "./COMPONENTS/TOPNAV/TopNav";
import NavBar from "./COMPONENTS/NAVBAR/NavBar";
import { Routes, Route, useLocation } from "react-router-dom";
import Gdpr from "./COMPONENTS/GDPR/Gdpr";
import Home from "./Home";
import { useEffect, useState } from "react";
import GoogleAnalytics from "./COMPONENTS/GOOGLEANALYTICS/GoogleAnalytics";
import CookieBanner from "./COMPONENTS/CookieBanner/CookieBanner";
import CookiesAbout from "./COMPONENTS/CookiesAbout/CookiesAbout";
import Reservations from "./COMPONENTS/VYSETRENIA/Reservations";
import AppointmentForm from "./COMPONENTS/VYSETRENIA/AppointmentForm";
import ReservationForm from "./COMPONENTS/VYSETRENIA/ReservationForm";
import ReservationCreated from "./COMPONENTS/VYSETRENIA/ReservationCreated";
import LeafletPartner from "./COMPONENTS/LEAFLET/LeafletPartner";
import { Helmet } from "react-helmet";
import { getSEOData } from "./utils/seoData";
import Footer from "./COMPONENTS/FOOTER/Footer";
import Chatbot from "./COMPONENTS/Chatbot/Chatbot";

import { CONSENT_CHANGE_EVENT, getCookieConsent } from "./lib/cookieConsent";

export default function App() {
  const [showLetakPartner, setShowLetakPartner] = useState(false);

  const [showPoukazky, setShowPoukazky] = useState(false);

  const [openGallery, setOpenGallery] = useState(false);

  const [cookieConsent, setCookieConsentState] = useState(() =>
    getCookieConsent(),
  );

  const GoogleAnalyticsID = import.meta.env.VITE_GOOGLE_ANALYTICS_ID;

  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const id = location.hash.slice(1);

    let attempts = 0;
    let timeoutId;

    const scrollToHash = () => {
      const element = document.getElementById(id);

      if (!element) {
        if (attempts < 30) {
          attempts += 1;
          timeoutId = setTimeout(scrollToHash, 100);
        }

        return;
      }

      // Počkáme, kým sa stránka po zmene route dorenderuje.
      timeoutId = setTimeout(() => {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);
    };

    scrollToHash();

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [location.pathname, location.hash]);

  const { title, description } = getSEOData(location.pathname);

  useEffect(() => {
    const handleConsentChange = (event) => {
      setCookieConsentState(event.detail);
    };

    window.addEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);

    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
    };
  }, []);

  const showBanner = cookieConsent === null;

  return (
    <div className="App">
      <Helmet>
        <title>{title}</title>

        <meta name="description" content={description} />
      </Helmet>

      {cookieConsent === "granted" && GoogleAnalyticsID && (
        <GoogleAnalytics GA_MEASUREMENT_ID={GoogleAnalyticsID} />
      )}

      {showBanner && <CookieBanner />}

      <TopNav />

      <NavBar
        setShowLetakPartner={setShowLetakPartner}
        setShowPoukazky={setShowPoukazky}
        showLetakPartner={showLetakPartner}
        setOpenGallery={setOpenGallery}
      />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<Home />} />
          <Route path="/onas" element={<Home />} />

          <Route
            path="/letak"
            element={<LeafletPartner openGallery={openGallery} />}
          />

          <Route path="/gdpr" element={<Gdpr />} />

          <Route path="/dermocentrum" element={<Home />} />

          <Route
            path="/poukazky"
            element={<Home showPoukazky={showPoukazky} />}
          />

          <Route path="/kontakt" element={<Home />} />

          <Route path="/cookies" element={<CookiesAbout />} />

          <Route path="/vysetrenie" element={<Reservations />} />

          <Route path="/rezervacia" element={<AppointmentForm />} />

          <Route path="/rezervacny-formular" element={<ReservationForm />} />

          <Route
            path="/vytvorenie-rezervacie"
            element={<ReservationCreated />}
          />
        </Routes>
      </main>

      <Footer />
      <Chatbot></Chatbot>
    </div>
  );
}
