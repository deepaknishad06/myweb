import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { getServerEnv } from "@/lib/env";

const localBuckets = new Map<string, { count: number; expiresAt: number }>();

export async function checkRateLimit(
  key: string,
  limit: number,
  window: `${number} ${"s" | "m" | "h"}`,
) {
  const env = getServerEnv();
  if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
    const limiter = new Ratelimit({
      redis: new Redis({
        url: env.UPSTASH_REDIS_REST_URL,
        token: env.UPSTASH_REDIS_REST_TOKEN,
      }),
      limiter: Ratelimit.slidingWindow(limit, window),
      prefix: "perfect-web-dev",
    });
    const result = await limiter.limit(key);
    return { allowed: result.success, reset: result.reset };
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("Configure Upstash Redis before enabling production API routes.");
  }

  const now = Date.now();
  const duration =
    Number.parseInt(window, 10) *
    (window.endsWith("h") ? 3_600_000 : window.endsWith("m") ? 60_000 : 1000);
  const current = localBuckets.get(key);
  if (!current || current.expiresAt <= now) {
    if (localBuckets.size > 1000) {
      for (const [bucketKey, bucket] of localBuckets) {
        if (bucket.expiresAt <= now) localBuckets.delete(bucketKey);
      }
    }
    localBuckets.set(key, { count: 1, expiresAt: now + duration });
    return { allowed: true, reset: now + duration };
  }
  current.count += 1;
  return { allowed: current.count <= limit, reset: current.expiresAt };
}
