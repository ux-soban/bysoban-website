// Vercel Function behind the contact form. Passes a message on to Discord.
// Needs the environment variable DISCORD_WEBHOOK_URL, which must never appear in client code or in git.

const LIMITS = { name: 200, email: 254, whatsapp: 40, timeline: 100, projectType: 100, package: 100, message: 4000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const hostOf = (url) => { try { return new URL(url).host; } catch { return null; } };
const reply = (status, body) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (origin && hostOf(origin) !== request.headers.get("host")) return reply(403, { ok: false, error: "forbidden" });

  let body;
  try {
    const text = await request.text();
    if (text.length > 20000) return reply(413, { ok: false, error: "too_long" });
    body = JSON.parse(text);
  } catch {
    return reply(400, { ok: false, error: "invalid" });
  }

  const lead = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = typeof body?.[key] === "string" ? body[key].trim() : "";
    if (value.length > max) return reply(400, { ok: false, error: "too_long", field: key });
    lead[key] = value;
  }
  if (!lead.name) return reply(400, { ok: false, error: "required", field: "name" });
  if (!EMAIL.test(lead.email)) return reply(400, { ok: false, error: "invalid", field: "email" });

  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) {
    console.error("Contact form: DISCORD_WEBHOOK_URL is not set");
    return reply(503, { ok: false, error: "unavailable" });
  }

  const field = (name, value, empty) => ({ name, value: value || empty, inline: true });
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        allowed_mentions: { parse: [] },
        embeds: [
          {
            title: "📩 New Lead from BySoban Portfolio",
            color: 0xc8f04e,
            // The description holds 4,096 characters, a field only 1,024.
            description: lead.message || "No message",
            fields: [
              field("👤 Name", lead.name),
              field("📧 Email", lead.email),
              field("WhatsApp", lead.whatsapp, "Not provided"),
              field("⏱️ Timeline", lead.timeline, "Not specified"),
              field("🛠️ Project Type", lead.projectType, "Not specified"),
              field("📦 Package", lead.package, "Not specified"),
            ],
            footer: { text: "BySoban Portfolio • Contact Form" },
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });
    if (!res.ok) {
      console.error(`Contact form: Discord answered ${res.status}`);
      return reply(502, { ok: false, error: "not_delivered" });
    }
  } catch (error) {
    // Only the kind of error: the full one can contain the webhook address.
    console.error(`Contact form: ${error?.name ?? "request failed"}`);
    return reply(502, { ok: false, error: "not_delivered" });
  }
  return reply(200, { ok: true });
}
