import { validateContact } from "@/lib/validation";

const MAX_BODY_BYTES = 10 * 1024;
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

// In-memory limiter: fine for a single instance, use a shared store (Redis, KV) when scaling out.
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ ok: false, message: "Content-Type must be application/json." }, { status: 415 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip, Date.now())) {
    return Response.json(
      { ok: false, message: "Too many requests. Please try again in a minute." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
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

  // Wire a mail provider here (Resend, SMTP, etc.) using environment variables. See README.
  const { name, company, budget, message } = result.data;
  console.info("[contact] new enquiry", {
    name,
    company: company || "-",
    budget,
    messageLength: message.length,
  });

  return Response.json({ ok: true });
}
