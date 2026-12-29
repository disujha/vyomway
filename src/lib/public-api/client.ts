import type { z } from "zod";

/**
 * Server-side Public API Client for VYOMWAY UCI (`/api/public/v1/*`).
 *
 * Rules enforced:
 * - Strictly server-side (`UCI_PUBLIC_API_BASE_URL` and `UCI_PUBLIC_API_KEY` are never `NEXT_PUBLIC_`).
 * - Runtime Zod schema validation on every response (stripping any unlisted fields).
 * - Explicit status discrimination (`ok` | `not_found` | `unconfigured` | `unavailable`).
 * - NEVER fabricates or hardcodes fallback opportunity records when UCI API is unavailable.
 */

export type PublicApiResult<T> =
  | { status: "ok"; data: T }
  | { status: "not_found" }
  | { status: "unconfigured"; message: string }
  | { status: "unavailable"; message: string };

export const PUBLIC_CACHE_TAGS = {
  all: "uci-public-all",
  atlas: "uci-public-atlas",
  regions: "uci-public-regions",
  stations: "uci-public-stations",
  corridors: "uci-public-corridors",
  opportunities: "uci-public-opportunities",
  precedents: "uci-public-precedents",
  station: (slug: string) => `uci-public-station-${slug}`,
  corridor: (slug: string) => `uci-public-corridor-${slug}`,
  opportunity: (slug: string) => `uci-public-opportunity-${slug}`,
  precedent: (slug: string) => `uci-public-precedent-${slug}`,
} as const;

export function isUciPublicApiConfigured(): boolean {
  return Boolean(process.env.UCI_PUBLIC_API_BASE_URL?.trim());
}

export async function fetchFromUciPublicApi<T>(
  path: string,
  schema: z.ZodType<T, z.ZodTypeDef, unknown>,
  options: {
    tags: string[];
    revalidateSeconds?: number;
    fetchImpl?: typeof fetch;
  }
): Promise<PublicApiResult<T>> {
  const baseUrl = process.env.UCI_PUBLIC_API_BASE_URL?.trim();
  if (!baseUrl) {
    return {
      status: "unconfigured",
      message:
        "Published connectivity catalog is not connected in this environment yet.",
    };
  }

  const normalizedBase = baseUrl.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${normalizedBase}${normalizedPath}`;

  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  const apiKey = process.env.UCI_PUBLIC_API_KEY?.trim();
  if (apiKey) {
    headers["x-uci-public-api-key"] = apiKey;
  }

  const fetcher = options.fetchImpl ?? fetch;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    const res = await fetcher(url, {
      method: "GET",
      headers,
      signal: controller.signal,
      next: {
        revalidate: options.revalidateSeconds ?? 300,
        tags: [PUBLIC_CACHE_TAGS.all, ...options.tags],
      },
    } as RequestInit);

    clearTimeout(timer);

    if (res.status === 404) {
      return { status: "not_found" };
    }

    if (!res.ok) {
      return {
        status: "unavailable",
        message: `Published catalog service returned HTTP ${res.status}.`,
      };
    }

    const json = await res.json().catch(() => null);
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      console.error(
        `[VYOMWAY Public API] Schema validation failed for ${normalizedPath}:`,
        parsed.error.flatten()
      );
      return {
        status: "unavailable",
        message:
          "Published catalog payload failed schema validation and was safely withheld.",
      };
    }

    return { status: "ok", data: parsed.data };
  } catch (err) {
    console.error(`[VYOMWAY Public API] Fetch failed for ${normalizedPath}:`, err);
    return {
      status: "unavailable",
      message: "Published connectivity catalog is temporarily unreachable.",
    };
  }
}
