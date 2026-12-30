import { z } from "zod";

export const interests = [
  "ERP system",
  "Web or mobile application",
  "Healthcare technology",
  "Ernix",
  "RemitIQ",
  "HR, Payroll & Finance",
  "IT consulting",
  "Digital marketing",
  "Something else",
] as const;

export type Interest = (typeof interests)[number];

/** Short names for links such as /contact?topic=erp, which open the form with that topic chosen. */
export const topics = {
  erp: "ERP system",
  web: "Web or mobile application",
  healthcare: "Healthcare technology",
  ernix: "Ernix",
  remitiq: "RemitIQ",
  hr: "HR, Payroll & Finance",
  consulting: "IT consulting",
  marketing: "Digital marketing",
} as const satisfies Record<string, Interest>;

export const contactHref = (topic: keyof typeof topics) => `/contact?topic=${topic}`;

/** What to mention for each topic, so the first reply can be a useful one. */
export const hints: Record<Interest, string> = {
  "ERP system": "Which departments it is for, the tools you use now and roughly how many people would use it.",
  "Web or mobile application": "What it should do, who will use it and a link to your current site if you have one.",
  "Healthcare technology": "How your team handles claims today and where they get stuck.",
  Ernix: "How claims move through your billing team and which step slows them down.",
  RemitIQ: "What your finance team struggles to see and how many facilities you have.",
  "HR, Payroll & Finance": "How many people you pay and how attendance reaches payroll today.",
  "IT consulting": "The decision you are trying to make and what you have looked at so far.",
  "Digital marketing": "Who you want to reach, and a link to your website or social pages.",
  "Something else": "Tell us in your own words. We will work out who should answer.",
};

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  email: z.email("Enter an email address, such as name@company.com."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()./-]+$/, "Enter a phone number using digits, with a country code if you can.")
    .refine((v) => {
      const digits = v.replace(/\D/g, "").length;
      return digits >= 7 && digits <= 15;
    }, "Enter a phone number with 7 to 15 digits."),
  company: z.string().trim().max(120, "Keep the company name under 120 characters."),
  interest: z.enum(interests, "Choose what you are interested in."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more, in at least 10 characters.")
    .max(3000, "Keep the message under 3,000 characters."),
  /** Hidden from people. Anything typed here comes from a bot. */
  _gotcha: z.string().optional(),
});

export type Enquiry = z.infer<typeof enquirySchema>;

/** Tells the sales team at a glance whether this is a demo request or a general enquiry. */
export const enquirySubject = (e: Enquiry, demo = false) => `${demo ? "Demo request" : "Enquiry"}: ${e.interest}`;

/** Opens the visitor's own email app with everything they typed. */
export function enquiryMailto(to: string, e: Enquiry, demo = false) {
  const body = [
    e.message,
    "",
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone}`,
    ...(e.company ? [`Company: ${e.company}`] : []),
  ].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(enquirySubject(e, demo))}&body=${encodeURIComponent(body)}`;
}
