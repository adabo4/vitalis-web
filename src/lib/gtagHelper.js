export function pageview(GA_MEASUREMENT_ID, url) {
    if (!GA_MEASUREMENT_ID || !window.gtag) {
        return;
    }

    window.gtag("event", "page_view", {
        page_path: url,
        page_location: window.location.href,
        send_to: GA_MEASUREMENT_ID,
    });
}