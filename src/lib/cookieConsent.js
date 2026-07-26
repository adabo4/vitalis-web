// src/lib/cookieConsent.js

export const CONSENT_COOKIE_NAME = "cookie_consent";
export const CONSENT_CHANGE_EVENT = "cookie-consent-change";

const CONSENT_DURATION_DAYS = 30;

export function getCookieConsent() {
    const cookie = document.cookie
        .split(";")
        .map((item) => item.trim())
        .find((item) =>
            item.startsWith(`${CONSENT_COOKIE_NAME}=`),
        );

    if (!cookie) {
        return null;
    }

    const value = cookie.split("=")[1];

    if (value === "granted" || value === "denied") {
        return value;
    }

    return null;
}

export function setCookieConsent(status) {
    if (status !== "granted" && status !== "denied") {
        return;
    }

    const maxAge =
        CONSENT_DURATION_DAYS * 24 * 60 * 60;

    document.cookie = [
        `${CONSENT_COOKIE_NAME}=${status}`,
        "path=/",
        `max-age=${maxAge}`,
        "SameSite=Lax",
        window.location.protocol === "https:"
            ? "Secure"
            : "",
    ]
        .filter(Boolean)
        .join("; ");

    window.dispatchEvent(
        new CustomEvent(CONSENT_CHANGE_EVENT, {
            detail: status,
        }),
    );
}

function expireCookie(name, domain) {
    const domainPart = domain
        ? `; domain=${domain}`
        : "";

    document.cookie =
        `${name}=; Max-Age=0; path=/${domainPart}`;
}

export function deleteAnalyticsCookies() {
    const cookieNames = document.cookie
        .split(";")
        .map((cookie) => cookie.split("=")[0].trim());

    cookieNames.forEach((name) => {
        const isAnalyticsCookie =
            name === "_ga" ||
            name === "_gid" ||
            name === "_gat" ||
            name.startsWith("_ga_");

        if (!isAnalyticsCookie) {
            return;
        }

        expireCookie(name);
        expireCookie(name, window.location.hostname);
        expireCookie(
            name,
            `.${window.location.hostname}`,
        );
    });
}