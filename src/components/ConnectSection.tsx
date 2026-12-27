"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { DEVELOPER_PROFILE } from "@/data/portfolio";

export function ConnectSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [mailtoDraft, setMailtoDraft] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    setMailtoDraft(`mailto:${DEVELOPER_PROFILE.email}?subject=${subject}&body=${body}`);
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="connect"
      className="stage-aurora relative scroll-mt-16 overflow-hidden pt-24 pb-24 sm:pt-32 sm:pb-32"
    >
      {/* Subtle Giant Background Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 flex select-none justify-center overflow-hidden opacity-20"
      >
        <span
          className="text-[16vw] font-medium leading-none tracking-[-0.06em] text-transparent bg-clip-text"
          style={{
            backgroundImage:
              "linear-gradient(180deg, var(--stage-word-from), var(--stage-word-to))",
          }}
        >
          CONNECT
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left CTA Column */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-[13px] font-medium uppercase tracking-wider text-stage-tint">
              Let&apos;s Connect
            </p>
            <h2 className="max-w-[14ch] bg-linear-to-r from-stage-ink from-40% to-stage-tint bg-clip-text text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.04em] text-balance text-transparent">
              Let&apos;s build something reliable together.
            </h2>
            <p className="mt-5 max-w-[30rem] text-[15px] leading-relaxed text-stage-ink/85 sm:text-base">
              Looking for a Full Stack Developer skilled in Laravel, Next.js,
              Node.js, TypeScript, and MySQL? Reach out for full-time roles,
              onsite or relocation opportunities, or web architecture projects.
            </p>

            {/* Location & Phone Metadata */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-stage-ink/75">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {DEVELOPER_PROFILE.location} ({DEVELOPER_PROFILE.relocation})
              </span>
              <a
                href={DEVELOPER_PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-stage-ink"
              >
                <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {DEVELOPER_PROFILE.phone}
              </a>
            </div>

            {/* Glass Action Pills */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-stage-ink px-6 text-[14px] font-medium text-stage-floor transition-transform hover:opacity-90 active:scale-[0.98]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{DEVELOPER_PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-stage-ink/20 bg-stage-ink/5 px-5 text-[14px] font-medium text-stage-ink backdrop-blur-md transition-colors hover:bg-stage-ink/10"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={DEVELOPER_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-stage-ink/20 bg-stage-ink/5 px-5 text-[14px] font-medium text-stage-ink backdrop-blur-md transition-colors hover:bg-stage-ink/10"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Message Card */}
          <div className="lg:col-span-6">
            <div className="shadow-glow rounded-3xl border border-white/12 bg-[#0b0e0d]/90 p-6 text-white backdrop-blur-2xl sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">
                    Draft ready to send
                  </h3>
                  <p className="mt-2 text-[14px] text-white/70">
                    Open your email app to send this message directly to{" "}
                    <span className="text-white">{DEVELOPER_PROFILE.email}</span>.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {mailtoDraft && (
                      <a
                        href={mailtoDraft}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-[13px] font-medium text-accent-foreground transition-opacity hover:opacity-90"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Email App</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-5 text-[13px] font-medium text-white transition-colors hover:bg-white/10"
                    >
                      <span>Write another message</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-[13px] font-medium text-white/80"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="h-11 w-full rounded-xl border border-white/12 bg-white/5 px-3.5 text-[14px] text-white placeholder:text-white/35 transition-colors focus:border-accent focus:outline-0 focus-visible:border-accent focus-visible:outline-0"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-[13px] font-medium text-white/80"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="h-11 w-full rounded-xl border border-white/12 bg-white/5 px-3.5 text-[14px] text-white placeholder:text-white/35 transition-colors focus:border-accent focus:outline-0 focus-visible:border-accent focus-visible:outline-0"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-[13px] font-medium text-white/80"
                    >
                      Project or Opportunity
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your stack, timeline, or role..."
                      className="w-full rounded-xl border border-white/12 bg-white/5 p-3.5 text-[14px] text-white placeholder:text-white/35 transition-colors focus:border-accent focus:outline-0 focus-visible:border-accent focus-visible:outline-0"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-accent-foreground transition-transform hover:opacity-90 active:scale-[0.99] focus-visible:outline-1 focus-visible:outline-offset-2"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
