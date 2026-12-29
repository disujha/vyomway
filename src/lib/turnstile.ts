/**
 * Optional Cloudflare Turnstile server-side verification.
 * Active automatically whenever TURNSTILE_SECRET_KEY is configured in server env.
 */
export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: true, skipped: true };
  }

  if (!token || token.trim().length < 10) {
    return {
      ok: false,
      error: "Please complete the verification check before submitting.",
    };
  }

  try {
    const form = new URLSearchParams();
    form.set("secret", secret);
    form.set("response", token.trim());
    if (remoteIp && remoteIp !== "unknown") {
      form.set("remoteip", remoteIp);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: form.toString(),
        cache: "no-store",
      }
    );

    if (!res.ok) {
      return {
        ok: false,
        error: "Verification service temporarily unavailable. Please retry.",
      };
    }

    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      return {
        ok: false,
        error: "Verification check did not pass. Please refresh and try again.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Could not verify submission check. Please try again.",
    };
  }
}
