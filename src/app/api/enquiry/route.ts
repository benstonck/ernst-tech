import { enquirySchema } from "@/lib/enquiry";
import { mailEnquiry } from "@/lib/mailer";

const WINDOW = 10 * 60_000;
const LIMIT = 20;
/** Recent requests by address. Each server process keeps its own count. */
const recent = new Map<string, number[]>();

function tooMany(address: string) {
  const now = Date.now();
  for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW) recent.delete(key);
  const times = (recent.get(address) ?? []).filter((t) => now - t < WINDOW);
  if (times.length >= LIMIT) return true;
  recent.set(address, [...times, now]);
  return false;
}

const refuse = (status: number, reason: string) => Response.json({ ok: false, reason }, { status });

/** Receives every enquiry and demo form. Answers { ok: true } only after the mail server accepts the message. */
export async function POST(request: Request) {
  const origin = request.headers.get("sec-fetch-site");
  if (origin && origin !== "same-origin") return refuse(403, "origin");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return refuse(415, "type");
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown")) return refuse(429, "limit");

  let body;
  try {
    const text = await request.text();
    if (text.length > 20_000) return refuse(413, "size");
    body = JSON.parse(text);
  } catch {
    return refuse(400, "json");
  }
  const enquiry = enquirySchema.safeParse(body);
  if (!enquiry.success) return refuse(400, "fields");
  if (enquiry.data._gotcha) return refuse(400, "spam");

  try {
    const result = await mailEnquiry(enquiry.data, body.demo === true);
    return result === "sent" ? Response.json({ ok: true }) : refuse(503, result);
  } catch (error) {
    const { code, message } = error as { code?: string; message?: string };
    console.error(`Enquiry not sent. ${[code, message].filter(Boolean).join(": ")}`);
    return refuse(502, "mail");
  }
}
