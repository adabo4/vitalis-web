import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageview } from "../../lib/gtagHelper";

export default function GoogleAnalytics({ GA_MEASUREMENT_ID }) {
  const location = useLocation();

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) {
      return;
    }

    window.dataLayer = window.dataLayer || [];

    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };

    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    const existingScript = document.querySelector(
      `script[data-google-analytics="${GA_MEASUREMENT_ID}"]`,
    );

    if (!existingScript) {
      const script = document.createElement("script");

      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      script.async = true;
      script.dataset.googleAnalytics = GA_MEASUREMENT_ID;

      document.head.appendChild(script);
    }

    window.gtag("js", new Date());

    window.gtag("config", GA_MEASUREMENT_ID, {
      send_page_view: false,
    });
  }, [GA_MEASUREMENT_ID]);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !window.gtag) {
      return;
    }

    const url = location.pathname + location.search + location.hash;

    pageview(GA_MEASUREMENT_ID, url);
  }, [location, GA_MEASUREMENT_ID]);

  return null;
}
