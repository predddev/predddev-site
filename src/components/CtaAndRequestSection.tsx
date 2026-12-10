"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle,
  GithubLogo,
  PaperPlaneTilt,
  ShieldCheck,
  WarningCircle,
} from "@phosphor-icons/react";
import { PRIMARY_CTA_LABEL, SITE_LINKS } from "@/data/landing";
import { submitContactLead } from "@/lib/firebase";
import { useScrollReveal } from "@/lib/gsap";

interface FormErrors {
  name?: string;
  email?: string;
  details?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CtaAndRequestSection() {
  const sectionRef = useScrollReveal<HTMLDivElement>(0.1);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<{
    email: string;
    id: string;
  } | null>(null);
  const [issueHref, setIssueHref] = useState<string>(SITE_LINKS.githubIssues);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Enter your name using at least two characters.";
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = "Enter a valid email address such as dev@company.com.";
    }
    if (details.trim().length < 10) {
      next.details =
        "Describe your inquiry or feature request in at least ten characters.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    const title = encodeURIComponent(`[Lead] ${name.trim()}`);
    const body = encodeURIComponent(
      `Contact: ${name.trim()} (${email.trim()})\n\n${details.trim()}`
    );
    setIssueHref(`${SITE_LINKS.githubIssues}?title=${title}&body=${body}`);

    try {
      const leadId = await submitContactLead({ name, email, details });
      setSubmittedLead({ email: email.trim(), id: leadId });
    } catch (err) {
      const message =
        err instanceof Error && err.message.toLowerCase().includes("permission")
          ? "Submission failed because Firestore blocked write access. Check Firebase security rules for the leads collection."
          : "Submission failed before reaching Firebase. Check your internet connection and try again.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setDetails("");
    setErrors({});
    setSubmitError(null);
    setSubmittedLead(null);
  }

  return (
    <section id="follow" className="bg-[#181818] py-16 md:py-24">
      <div ref={sectionRef} className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Risk Reversal + Final Primary CTA (A2 #11, #12) */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl border border-[#272727] bg-[#000000] p-4 md:p-8">
            <div>
              <span className="caption-3 inline-flex items-center gap-2 rounded-lg border border-[#272727] bg-[#181818] px-3 py-1 text-[#FFFFFF]">
                <ShieldCheck
                  size={16}
                  weight="bold"
                  className="text-[#D91F27]"
                  aria-hidden="true"
                />
                Zero lock in guarantee
              </span>

              <h2 className="heading-2 mt-6 max-w-[680px] text-[#FFFFFF]">
                Start building with PREDDDEV today
              </h2>

              <p className="body-3 mt-4 text-[#A3A3A3]">
                Inspect every line on GitHub, fork freely, and adopt each tool
                with zero subscription traps or hidden runtime requirements.
              </p>

              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "Open source code readable on day one",
                  "Zero vendor lock and zero paid runtime fees",
                  "Built in public with direct GitHub issue tracking",
                ].map((line) => (
                  <li
                    key={line}
                    className="body-5 flex items-center gap-2 text-[#D4D4D4]"
                  >
                    <CheckCircle
                      size={16}
                      weight="fill"
                      className="shrink-0 text-[#D91F27]"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href={SITE_LINKS.githubOrg}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] px-3 py-2 button-md text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
              >
                <GithubLogo size={18} weight="bold" aria-hidden="true" />
                <span>{PRIMARY_CTA_LABEL}</span>
                <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Firebase Connected Contact Lead Form (B9 + B10) */}
          <div className="lg:col-span-6 rounded-3xl border border-[#272727] bg-[#000000] p-4 md:p-8">
            <h3 className="heading-4 text-[#FFFFFF]">
              Send a project or tool inquiry
            </h3>
            <p className="body-6 mt-2 text-[#9B9B9B]">
              Share what you are building or which tool you need next. Leads are
              saved directly to PREDDDEV Firebase.
            </p>

            {isSubmitting ? (
              <div
                aria-label="Sending contact lead"
                className="mt-6 flex flex-col gap-4"
              >
                <div className="skeleton-pulse h-10 w-full rounded-lg" />
                <div className="skeleton-pulse h-10 w-full rounded-lg" />
                <div className="skeleton-pulse h-24 w-full rounded-lg" />
              </div>
            ) : submittedLead ? (
              <div className="mt-6 rounded-3xl border border-[#272727] bg-[#181818] p-4">
                <div className="flex items-center gap-2 text-[#FFFFFF]">
                  <CheckCircle
                    size={20}
                    weight="fill"
                    className="text-[#4CFF80]"
                    aria-hidden="true"
                  />
                  <span className="title-3">
                    Inquiry saved for {submittedLead.email}
                  </span>
                </div>
                <p className="body-6 mt-2 text-[#A3A3A3]">
                  Your message was recorded in Firebase under reference{" "}
                  <code className="font-mono text-[#FFFFFF]">
                    {submittedLead.id}
                  </code>
                  . We will follow up by email.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg bg-[#FFFFFF] px-3 py-2 button-sm text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
                  >
                    Send another note
                  </button>
                  <a
                    href={issueHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-2 button-sm text-[#FFFFFF] predd-transition-color hover:bg-[#272727] active:scale-[0.98]"
                  >
                    <span>Also open GitHub issue</span>
                    <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="mt-6 flex flex-col gap-4"
              >
                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-lg border border-[#D91F27] bg-[#181818] p-3 text-[#F03039]"
                  >
                    <WarningCircle
                      size={18}
                      weight="bold"
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="caption-2">{submitError}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="req-name"
                    className="caption-1 block text-[#FFFFFF]"
                  >
                    Name
                  </label>
                  <input
                    id="req-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "req-name-err" : undefined}
                    placeholder="Alex Rivera"
                    className="body-6 mt-2 w-full rounded-lg border border-[#272727] bg-[#181818] px-3 py-2 text-[#FFFFFF] placeholder:text-[#737373]"
                  />
                  {errors.name && (
                    <p
                      id="req-name-err"
                      role="alert"
                      className="caption-4 mt-1 text-[#F03039]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-email"
                    className="caption-1 block text-[#FFFFFF]"
                  >
                    Email
                  </label>
                  <input
                    id="req-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "req-email-err" : undefined
                    }
                    placeholder="alex@studio.dev"
                    className="body-6 mt-2 w-full rounded-lg border border-[#272727] bg-[#181818] px-3 py-2 text-[#FFFFFF] placeholder:text-[#737373]"
                  />
                  {errors.email && (
                    <p
                      id="req-email-err"
                      role="alert"
                      className="caption-4 mt-1 text-[#F03039]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-details"
                    className="caption-1 block text-[#FFFFFF]"
                  >
                    What should we build or help with
                  </label>
                  <textarea
                    id="req-details"
                    name="details"
                    rows={3}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={
                      errors.details ? "req-details-err" : undefined
                    }
                    placeholder="Tell us the Flutter package, scraper format, or downloader feature you need."
                    className="body-6 mt-2 w-full rounded-lg border border-[#272727] bg-[#181818] px-3 py-2 text-[#FFFFFF] placeholder:text-[#737373]"
                  />
                  {errors.details && (
                    <p
                      id="req-details-err"
                      role="alert"
                      className="caption-4 mt-1 text-[#F03039]"
                    >
                      {errors.details}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg bg-[#FFFFFF] px-3 py-2 button-md text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
                >
                  <PaperPlaneTilt size={16} weight="bold" aria-hidden="true" />
                  <span>Send inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
