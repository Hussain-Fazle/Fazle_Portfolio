import React from "react";
import { Briefcase, Check, GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Left Heading Column */}
        <MotionReveal className="lg:col-span-5">
          <p className="mb-4 text-[13px] font-medium uppercase tracking-wider text-accent-ink">
            Experience &amp; Education
          </p>
          <h2 className="max-w-[14ch] text-[clamp(2.125rem,4.2vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.04em] text-balance text-foreground">
            2+ years leading &amp; shipping live software.
          </h2>
          <p className="mt-5 max-w-[30rem] text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Leading a 4-person cross-functional team on 3 live UK travel
            websites—owning Laravel backends, Next.js frontends, payment
            integrations, and VPS CI/CD deployments.
          </p>

          {/* Compact Education Summary */}
          <div className="mt-8 space-y-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="flex items-start gap-3 rounded-2xl border border-border bg-card/70 p-4"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-medium text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-accent-ink">
                    {edu.period} · {edu.score}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>

        {/* Right Experience Cards (inspired by Reference Pricing/Customer Cards) */}
        <MotionReveal delayMs={140} className="space-y-5 lg:col-span-7">
          {EXPERIENCES.map((exp, index) => {
            const isCurrent = index === 0;
            return (
              <article
                key={exp.id}
                className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 ${
                  isCurrent
                    ? "stage-card-aurora border-accent/35 text-stage-ink shadow-glow"
                    : "border-border bg-card text-foreground"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        isCurrent
                          ? "bg-accent text-accent-foreground"
                          : "bg-accent-soft text-accent-ink"
                      }`}
                    >
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium tracking-[-0.02em]">
                        {exp.role}
                      </h3>
                      <p
                        className={`text-[14px] ${
                          isCurrent ? "text-stage-ink/75" : "text-muted-foreground"
                        }`}
                      >
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[12px] ${
                      isCurrent
                        ? "border border-stage-ink/15 bg-stage-ink/10 text-stage-ink"
                        : "border border-border bg-muted text-muted-foreground"
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>

                <p
                  className={`mt-5 text-[15px] leading-relaxed ${
                    isCurrent ? "text-stage-ink/85" : "text-muted-foreground"
                  }`}
                >
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {exp.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px]">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isCurrent ? "text-accent" : "text-accent-ink"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          isCurrent ? "text-stage-ink/90" : "text-foreground/90"
                        }
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-current/10 pt-5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full px-3 py-1 text-[12px] font-medium ${
                        isCurrent
                          ? "bg-stage-ink/10 text-stage-ink"
                          : "border border-border bg-muted/60 text-foreground/85"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </MotionReveal>
      </div>
    </section>
  );
}
