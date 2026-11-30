import { validateContact } from "@/lib/validation";

/*
 * CONTACT DELIVERY IS A STUB.
 *
 * A valid submission is validated, rate limited and acknowledged with `{ ok: true }`, but it is NOT
 * sent anywhere: nothing is emailed, stored or forwarded. The only output is one server log line with
 * non-identifying data (reference id, budget bucket, message length). No name, email, company or
 * message text is logged.
 *
 * To go live, replace the marked block in `POST` with a call to a provider (Resend, Postmark, SMTP,
 * a CRM webhook) and read its credentials from environment variables, for example
 * CONTACT_PROVIDER_API_KEY and CONTACT_TO_EMAIL. Never hard-code secrets. Until then the form's
 * "we will reply" message is not backed by a real inbox. See README, "Contact delivery".
 *
 * Rate limiting: in-memory and per instance. Behind a reverse proxy or CDN set TRUSTED_PROXY_HOPS
 * (1 for a single proxy such as Vercel or nginx) so the client address is taken from the proxy-appended
 * end of X-Forwarded-For. Without it the header is ignored (it is client-controlled) and all requests
 * share one bucket. Use a shared store (Redis, KV) when running several instances.
 */

const MAX_BODY_BYTES = 10 * 1024;
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const TRUSTED_PROXY_HOPS = Number.parseInt(process.env.TRUSTED_PROXY_HOPS ?? "0", 10) || 0;

const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  if (TRUSTED_PROXY_HOPS < 1) return "shared";
  const parts = (request.headers.get("x-forwarded-for") ?? "")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  // The proxies we trust append their peer address last; anything to the left is client-supplied.
  return parts[parts.length - TRUSTED_PROXY_HOPS] ?? "shared";
}

function rateLimited(key: string, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ ok: false, message: "Content-Type must be application/json." }, { status: 415 });
  }

  if (rateLimited(clientKey(request), Date.now())) {
    return Response.json(
      { ok: false, message: "Too many requests. Please try again in a minute." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    return Response.json({ ok: false, message: "Request body too large." }, { status: 413 });
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return Response.json({ ok: false, message: "Request body too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, message: "Request body must be valid JSON." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field. Pretend success and drop it.
  if (typeof body === "object" && body !== null && (body as Record<string, unknown>).website) {
    return Response.json({ ok: true });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return Response.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  // --- DELIVERY STUB: replace with a real provider call (see comment at the top of this file). ---
  const { budget, message } = result.data;
  console.info("[contact] enquiry accepted, delivery not configured (stub)", {
    ref: crypto.randomUUID().slice(0, 8),
    budget,
    messageLength: message.length,
  });
  // --- end stub ---

  return Response.json({ ok: true });
}

function methodNotAllowed() {
  return Response.json(
    { ok: false, message: "Method not allowed. Use POST." },
    { status: 405, headers: { Allow: "POST" } },
  );
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
