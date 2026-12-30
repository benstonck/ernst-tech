import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/data/site";
import { enquirySubject, type Enquiry } from "@/lib/enquiry";

/** Reads the mail settings, or lists the ones that are missing. Values are never logged or sent to the browser. */
function readSettings() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, MAIL_FROM, MAIL_TO } = process.env;
  const missing = Object.entries({ SMTP_HOST, SMTP_USER, SMTP_PASSWORD, MAIL_TO })
    .filter(([, value]) => !value)
    .map(([name]) => name);
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !MAIL_TO) return { missing };
  return {
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 465),
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    from: MAIL_FROM || SMTP_USER,
    to: MAIL_TO,
  };
}

/**
 * Hands one enquiry to the mail server. "sent" means the server accepted it for
 * the recipient. Throws when the server refuses it or cannot be reached.
 */
export async function mailEnquiry(enquiry: Enquiry, demo: boolean): Promise<"sent" | "not-configured"> {
  const settings = readSettings();
  if ("missing" in settings) {
    console.warn(`Enquiry not sent. Missing settings: ${settings.missing?.join(", ")}`);
    return "not-configured";
  }
  const { host, port, auth, from, to } = settings;
  const transport = nodemailer.createTransport({
    host,
    port,
    auth,
    secure: port === 465,
    requireTLS: true,
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
  });
  const oneLine = (value: string) => value.replace(/\s+/g, " ");
  const info = await transport.sendMail({
    from: { name: `${site.name} website`, address: from },
    to,
    replyTo: { name: oneLine(enquiry.name), address: enquiry.email },
    subject: enquirySubject(enquiry, demo),
    text: [
      enquiry.message,
      "",
      `Name: ${oneLine(enquiry.name)}`,
      `Email: ${enquiry.email}`,
      `Phone: ${oneLine(enquiry.phone)}`,
      `Company: ${oneLine(enquiry.company) || "Not given"}`,
      `Interested in: ${enquiry.interest}`,
      `Type: ${demo ? "Demo request" : "Enquiry"}`,
    ].join("\n"),
  });
  if (info.accepted.length === 0) throw new Error("The mail server did not accept the recipient");
  console.info(`Enquiry accepted by ${host}: ${info.messageId} ${info.response}`);
  return "sent";
}
