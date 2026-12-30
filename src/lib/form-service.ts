import { formService } from "@/data/site";
import { enquirySubject, type Enquiry } from "@/lib/enquiry";

/** The site has no working mail settings yet, so nothing was attempted. */
export class NotConnected extends Error {}

async function post(url: string, body: unknown) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  });
  if (response.ok) return response.text();
  const answer = await response.json().catch(() => null);
  if (answer?.reason === "not-configured") throw new NotConnected();
  throw new Error(`The form service answered ${response.status}`);
}

/**
 * Sends one enquiry. It resolves only when the service itself confirms that it
 * accepted the message, and throws in every other case. A 200 page that is not
 * a confirmation, such as a redirect to a sign-in screen, counts as a failure.
 */
export async function sendEnquiry(enquiry: Enquiry, demo: boolean) {
  const { _gotcha, ...fields } = enquiry;
  const subject = enquirySubject(enquiry, demo);

  if (formService.type === "emailjs") {
    if (_gotcha) throw new Error("Rejected as spam");
    const answer = await post("https://api.emailjs.com/api/v1.0/email/send", {
      service_id: formService.serviceId,
      template_id: formService.templateId,
      user_id: formService.publicKey,
      template_params: { ...fields, subject, reply_to: fields.email },
    });
    if (answer.trim() !== "OK") throw new Error("EmailJS did not confirm the message");
    return;
  }

  // Our own route answers { ok: true }, and so does Formspree. Similar services answer { success: true }.
  const answer = JSON.parse(
    formService.type === "site"
      ? await post("/api/enquiry", { ...enquiry, demo })
      : await post(formService.endpoint, { ...fields, _gotcha, _subject: subject }),
  );
  if (answer?.ok !== true && String(answer?.success) !== "true") {
    throw new Error("The form service did not confirm the message");
  }
}
