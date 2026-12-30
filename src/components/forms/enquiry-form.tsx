"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, ChevronDown, CircleAlert, CircleCheck, LoaderCircle, Mail } from "lucide-react";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import { toast } from "sonner";
import { Brace } from "@/components/brand/brace";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/data/site";
import {
  enquiryMailto,
  enquirySchema,
  hints,
  interests,
  topics,
  type Enquiry,
  type Interest,
} from "@/lib/enquiry";
import { NotConnected, sendEnquiry } from "@/lib/form-service";

type Result = { state: "sent"; name: string } | { state: "failed" | "unavailable"; mailto: string };

function Field({
  id,
  label,
  optional,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: FieldError;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-2 text-[0.9375rem]">
        {label}
        {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error.message}
        </p>
      )}
    </div>
  );
}

const noChange = () => () => {};

/** The thank-you message is much shorter than the form, so bring it to the visitor. */
function showThanks(el: HTMLDivElement | null) {
  if (!el) return;
  el.focus({ preventScroll: true });
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
}

export function EnquiryForm({
  interest,
  demo = false,
  picker = false,
}: {
  interest?: Interest;
  demo?: boolean;
  /** Shows the topics as buttons beside the fields, for the contact page. */
  picker?: boolean;
}) {
  const noun = demo ? "demo request" : "enquiry";
  const uid = useId();
  const [result, setResult] = useState<Result | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone: "", company: "", interest, message: "", _gotcha: "" },
  });

  const ready = useSyncExternalStore(noChange, () => true, () => false);
  const chosen = useWatch({ control, name: "interest" });

  // Links such as /contact?topic=erp arrive with their topic already chosen.
  useEffect(() => {
    if (!picker) return;
    const topic = new URLSearchParams(location.search).get("topic");
    if (topic && Object.hasOwn(topics, topic)) setValue("interest", topics[topic as keyof typeof topics]);
  }, [picker, setValue]);

  /** Shared wiring for a field: ids, error state and registration. */
  const field = (name: keyof Enquiry) => ({
    id: `${uid}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
    ...register(name),
  });

  async function send(data: Enquiry) {
    setResult(null);
    toast.dismiss();
    const mailto = enquiryMailto(site.email, data, demo);
    try {
      await sendEnquiry(data, demo);
      setResult({ state: "sent", name: data.name });
      reset();
      toast.success(`Your ${noun} has been sent.`);
    } catch (error) {
      if (error instanceof NotConnected) {
        setResult({ state: "unavailable", mailto });
        return;
      }
      setResult({ state: "failed", mailto });
      toast.error(`Your ${noun} was not sent.`);
    }
  }

  if (result?.state === "sent") {
    return (
      <div
        ref={showThanks}
        tabIndex={-1}
        role="status"
        className={`flex outline-none min-h-[34.75rem] flex-col items-start justify-center ${picker ? "p-6 sm:p-12" : ""}`}
      >
        <Toaster position="top-center" />
        <CircleCheck className="size-12 text-teal" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="mt-5 text-3xl tracking-tight">Thank you, {result.name}.</h3>
        <p className="mt-3 max-w-[40ch] text-muted-foreground">
          Your {noun} has been sent. We will reply to the email address you gave us.
        </p>
        <Button variant="outline" className="mt-7" onClick={() => setResult(null)}>
          Send another {noun}
        </Button>
      </div>
    );
  }

  const fields = (
    <>
      <Field id={`${uid}-name`} label="Full name" error={errors.name}>
        <Input autoComplete="name" data-first-field="" {...field("name")} />
      </Field>
      <Field id={`${uid}-company`} label="Company" optional error={errors.company}>
        <Input autoComplete="organization" {...field("company")} />
      </Field>
      <Field id={`${uid}-email`} label="Email" error={errors.email}>
        <Input type="email" autoComplete="email" {...field("email")} />
      </Field>
      <Field id={`${uid}-phone`} label="Phone number" error={errors.phone}>
        <Input type="tel" autoComplete="tel" {...field("phone")} />
      </Field>
      {!picker && (
        <Field id={`${uid}-interest`} label="Interested in" error={errors.interest} className="sm:col-span-2">
          <div className="relative">
            <select
              defaultValue={interest ?? ""}
              className="h-12 w-full appearance-none rounded-lg border border-input bg-white pr-11 pl-3.5 text-base transition-colors aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
              {...field("interest")}
            >
              <option value="" disabled>
                Choose a service or product
              </option>
              {interests.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </Field>
      )}
      <Field id={`${uid}-message`} label={demo ? "What would you like to see?" : "What do you need?"} error={errors.message} className="sm:col-span-2">
        {picker && (
          <p id={`${uid}-hint`} className="mb-2.5 text-[0.9375rem] text-muted-foreground">
            {chosen ? hints[chosen] : "Choose a topic and we will suggest what to include."}
          </p>
        )}
        <Textarea
          rows={picker ? 7 : 5}
          {...field("message")}
          {...(picker && {
            "aria-describedby": errors.message ? `${uid}-hint ${uid}-message-error` : `${uid}-hint`,
          })}
        />
      </Field>
      <Toaster position="top-center" />
      <div className="hidden" aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" {...register("_gotcha")} />
      </div>

      {result && (
        <div role="alert" className="rounded-lg border border-amber bg-amber/12 p-4 sm:col-span-2">
          <p className="flex gap-2.5 font-medium">
            <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            {result.state === "failed"
              ? `Your ${noun} was not sent. Check your connection and try again, or send it by email.`
              : `Your ${noun} has not been sent. This form is not connected yet, so please send it by email.`}
          </p>
          <Button asChild variant="outline" className="mt-3 ml-7.5">
            <a href={result.mailto}>
              <Mail aria-hidden="true" /> Open it in your email app
            </a>
          </Button>
        </div>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting || !ready} className="group sm:col-span-2">
        {isSubmitting ? (
          <>
            <LoaderCircle className="animate-spin" aria-hidden="true" /> Sending your {noun}
          </>
        ) : (
          <>
            {demo ? "Request a demo" : "Send enquiry"}
            <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </>
        )}
      </Button>
    </>
  );
  const shared = {
    noValidate: true,
    onSubmit: handleSubmit(send),
    "aria-busy": isSubmitting,
    "aria-label": demo ? "Demo request" : "Enquiry",
  };

  if (!picker) {
    return (
      <form {...shared} className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        {fields}
      </form>
    );
  }

  return (
    <form {...shared} className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_3.5rem_minmax(0,7fr)] lg:gap-x-2">
      <fieldset
        className="min-w-0 px-5 pt-6 sm:px-9 sm:pt-9 lg:py-12 lg:pr-0 lg:pl-12"
        aria-describedby={errors.interest ? `${uid}-interest-error` : undefined}
      >
        <legend className="float-left w-full font-heading text-2xl font-semibold tracking-tight">
          What is it about?
        </legend>
        <div className="clear-both grid grid-cols-2 gap-2 pt-5 lg:grid-cols-1">
          {interests.map((i) => (
            <label
              key={i}
              className="group flex min-h-12 cursor-pointer items-center gap-3 rounded-lg bg-mist px-3 py-2 leading-tight font-medium transition-colors last:col-span-full hover:bg-mint has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring max-sm:text-[0.9375rem] sm:px-4"
            >
              <input type="radio" value={i} className="sr-only" {...register("interest")} />
              <span
                aria-hidden="true"
                className="size-4.5 shrink-0 rounded-full border-2 border-navy/45 bg-white transition-[border-width] group-has-checked:border-[5px] group-has-checked:border-navy"
              />
              {i}
            </label>
          ))}
        </div>
        {errors.interest && (
          <p id={`${uid}-interest-error`} className="mt-2.5 text-sm text-destructive">
            {errors.interest.message}
          </p>
        )}
      </fieldset>
      <Brace className="my-12 self-stretch max-lg:hidden" />
      <div className="px-5 pt-5 sm:px-9 lg:hidden">
        <Brace direction="down" />
      </div>
      <div className="grid content-start gap-x-5 gap-y-5 px-5 pt-5 pb-6 sm:grid-cols-2 sm:px-9 sm:pb-9 lg:py-12 lg:pr-12 lg:pl-0">
        <h2 className="text-2xl tracking-tight sm:col-span-2">Your details</h2>
        {fields}
      </div>
    </form>
  );
}
