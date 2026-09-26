// rateLimiter.js

import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const redis = Redis.fromEnv();

export const chatRateLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(15, "1 h"),
    analytics: false,
});

export const contactRateLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(3, "5 m"),
    analytics: false,
});

export function getClientIp(request) {
    let forwardedFor;

    if (typeof request.headers?.get === "function") {
        // Web Request
        forwardedFor = request.headers.get("x-forwarded-for");
    } else {
        // Node / Vercel req
        forwardedFor = request.headers?.["x-forwarded-for"];
    }

    if (forwardedFor) {
        return forwardedFor.split(",")[0].trim();
    }

    return request.socket?.remoteAddress || "unknown";
}