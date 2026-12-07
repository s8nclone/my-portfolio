import type { H3Event } from "h3";

interface Bucket {
	count: number;
	resetAt: number;
}

const buckets = new Map<string, Bucket>();
let lastPrune = Date.now();

function pruneExpired(now: number) {
	if (now - lastPrune < 60_000) return;
	lastPrune = now;
	for (const [key, bucket] of buckets.entries()) {
		if (bucket.resetAt <= now) {
			buckets.delete(key);
		}
	}
}

/**
 * Simple in-memory fixed-window rate limiter per client IP + route bucket.
 */
export function enforceRateLimit(
	event: H3Event,
	options: { key: string; limit: number; windowMs: number },
) {
	const now = Date.now();
	pruneExpired(now);

	const ip = getRequestIP(event, { xForwardedFor: true }) || "unknown";
	const bucketKey = `${options.key}:${ip}`;
	let bucket = buckets.get(bucketKey);

	if (!bucket || bucket.resetAt <= now) {
		bucket = { count: 0, resetAt: now + options.windowMs };
		buckets.set(bucketKey, bucket);
	}

	bucket.count += 1;

	const remaining = Math.max(0, options.limit - bucket.count);
	const retryAfterSeconds = Math.max(
		1,
		Math.ceil((bucket.resetAt - now) / 1000),
	);

	setHeader(event, "X-RateLimit-Limit", String(options.limit));
	setHeader(event, "X-RateLimit-Remaining", String(remaining));

	if (bucket.count > options.limit) {
		setHeader(event, "Retry-After", retryAfterSeconds);
		throw createError({
			statusCode: 429,
			statusMessage: "Too many requests. Please try again later.",
		});
	}
}
