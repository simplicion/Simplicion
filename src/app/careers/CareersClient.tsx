"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  IndianRupee,
  Laptop,
  Loader2,
  MapPin,
  Share2,
  Sparkles,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import { CAREER_OPENINGS } from "@/constants";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import type { JobPosting } from "@/types";

const FORM_SLUG = "hj36z3twp5";
const FORM_TARGET_ID = `form-container-${FORM_SLUG}`;
const FORM_EMBED_SRC = "https://www.180trafficdirector.pro/form-embed.js";

const JOB_ICONS: Record<JobPosting["icon"], React.ReactNode> = {
  video: <Video className="h-6 w-6" />,
  "share-2": <Share2 className="h-6 w-6" />,
  "trending-up": <TrendingUp className="h-6 w-6" />,
};

export function CareersClient() {
  const [selectedJobId, setSelectedJobId] = useState<string>(CAREER_OPENINGS[0].id);
  const [applyRoleTitle, setApplyRoleTitle] = useState<string>(CAREER_OPENINGS[0].title);
  const [embedStatus, setEmbedStatus] = useState<"loading" | "ready" | "error">("loading");
  const embedHostRef = useRef<HTMLDivElement>(null);

  const selectedJob =
    CAREER_OPENINGS.find((job) => job.id === selectedJobId) ?? CAREER_OPENINGS[0];

  useEffect(() => {
    const host = embedHostRef.current;
    if (!host) return;

    const container = document.getElementById(FORM_TARGET_ID);
    if (container) {
      container.innerHTML = "";
    }

    setEmbedStatus("loading");

    const script = document.createElement("script");
    script.src = FORM_EMBED_SRC;
    script.async = true;
    script.dataset.formSlug = FORM_SLUG;
    script.dataset.target = `#${FORM_TARGET_ID}`;

    script.onload = () => {
      setEmbedStatus("ready");
    };
    script.onerror = () => {
      setEmbedStatus("error");
    };

    host.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      if (container) {
        container.innerHTML = "";
      }
    };
  }, []);

  const handleSelectJob = (job: JobPosting, scrollToDetails = true) => {
    setSelectedJobId(job.id);
    if (scrollToDetails) {
      document.getElementById("job-details")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleApplyForJob = (job: JobPosting) => {
    setSelectedJobId(job.id);
    setApplyRoleTitle(job.title);
    document.getElementById("apply-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="space-y-16">
      {/* Open Positions Summary Grid */}
      <section aria-labelledby="open-positions-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block mb-2 text-xs font-semibold tracking-[0.2em] uppercase text-primary">
              Open Positions
            </span>
            <h2
              id="open-positions-heading"
              className="heading-display text-2xl md:text-3xl text-text-primary"
            >
              Internship Openings
            </h2>
          </div>
          <p className="text-sm text-text-secondary font-[family-name:var(--font-space-grotesk)]">
            {CAREER_OPENINGS.length} Active Roles &bull; 1 Post Each &bull; Gayatri Nagar, Hyderabad
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAREER_OPENINGS.map((job) => {
            const isSelected = job.id === selectedJob.id;
            return (
              <div key={job.id} id={job.id} className="h-full">
                <GlassCard
                  hover
                  glow={isSelected}
                  gradientBorder
                  className={cn(
                    "h-full flex flex-col justify-between transition-all duration-300",
                    isSelected
                      ? "bg-surface/70 ring-2 ring-primary/50"
                      : "bg-surface/30"
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="p-3 rounded-[16px] bg-primary-muted text-primary">
                        {JOB_ICONS[job.icon]}
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success font-[family-name:var(--font-space-grotesk)]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-success"
                          aria-hidden="true"
                        />
                        Open &bull; {job.openings} Post
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-michroma)] text-base md:text-lg tracking-wide uppercase text-text-primary mb-2">
                      {job.title}
                    </h3>
                    <p className="text-xs font-medium text-primary mb-3">
                      {job.jobType} &bull; {job.duration}
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed mb-5">
                      {job.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 text-xs text-text-secondary font-[family-name:var(--font-space-grotesk)] mb-6">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface/80 border border-border/70">
                        <IndianRupee className="h-3.5 w-3.5 text-primary" />
                        {job.stipend}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface/80 border border-border/70">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        Hyderabad
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/60 flex items-center gap-3">
                    <Button
                      type="button"
                      variant={isSelected ? "secondary" : "outline"}
                      size="sm"
                      onClick={() => handleSelectJob(job, true)}
                      className="flex-1"
                    >
                      {isSelected ? "Viewing JD" : "View Details"}
                    </Button>
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => handleApplyForJob(job)}
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      className="flex-1"
                    >
                      Apply Now
                    </Button>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </section>

      {/* Selected Full Job Description */}
      <section id="job-details" aria-labelledby="jd-heading" className="scroll-mt-28">
        {/* Quick Switcher Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {CAREER_OPENINGS.map((job) => {
            const active = job.id === selectedJob.id;
            return (
              <button
                key={job.id}
                type="button"
                onClick={() => handleSelectJob(job, false)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border",
                  active
                    ? "bg-primary text-white border-primary shadow-[0_0_20px_rgba(37,99,235,0.25)]"
                    : "bg-surface/50 text-text-secondary border-border hover:text-text-primary hover:bg-surface-hover"
                )}
              >
                {job.title}
              </button>
            );
          })}
        </div>

        <div className="glass p-6 sm:p-8 md:p-10 rounded-[var(--radius-card)] gradient-border">
          {/* JD Header */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-border/60">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                  {selectedJob.company}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success font-[family-name:var(--font-space-grotesk)]">
                  {selectedJob.openings} Post Available
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-surface border border-border text-text-secondary">
                  {selectedJob.jobType}
                </span>
              </div>

              <h3
                id="jd-heading"
                className="font-[family-name:var(--font-michroma)] text-xl sm:text-2xl md:text-3xl tracking-wide uppercase text-text-primary"
              >
                Job Description &ndash; {selectedJob.title}
              </h3>
            </div>

            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={() => handleApplyForJob(selectedJob)}
              rightIcon={<ArrowRight className="h-4 w-4" />}
              className="shrink-0"
            >
              Apply for {selectedJob.title}
            </Button>
          </div>

          {/* Key Metadata Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-surface/50 border border-border/60">
              <Briefcase className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Job Type
                </p>
                <p className="text-sm font-medium text-text-primary mt-0.5">
                  {selectedJob.jobType}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-surface/50 border border-border/60">
              <IndianRupee className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Stipend
                </p>
                <p className="text-sm font-medium text-text-primary font-[family-name:var(--font-space-grotesk)] mt-0.5">
                  {selectedJob.stipend}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-surface/50 border border-border/60">
              <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Location
                </p>
                <p className="text-sm font-medium text-text-primary mt-0.5">
                  {selectedJob.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-surface/50 border border-border/60">
              <Calendar className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Working Days
                </p>
                <p className="text-sm font-medium text-text-primary mt-0.5">
                  {selectedJob.workingDays}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-surface/50 border border-border/60">
              <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Working Hours
                </p>
                <p className="text-sm font-medium text-text-primary font-[family-name:var(--font-space-grotesk)] mt-0.5">
                  {selectedJob.workingHours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-surface/50 border border-border/60">
              <Laptop className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Personal Laptop
                </p>
                <p className="text-sm font-medium text-text-primary mt-0.5">
                  Mandatory
                </p>
              </div>
            </div>
          </div>

          {/* JD Body Sections */}
          <div className="space-y-8">
            {/* About */}
            <div>
              <h4 className="text-lg font-semibold text-text-primary mb-3">
                About {selectedJob.company}
              </h4>
              <div className="space-y-3 text-text-secondary leading-relaxed">
                {selectedJob.about.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Roles & Responsibilities */}
              <div className="p-6 rounded-2xl bg-surface/40 border border-border/60">
                <h4 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Roles &amp; Responsibilities
                </h4>
                <ul className="space-y-3">
                  {selectedJob.responsibilities.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-text-secondary leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div className="p-6 rounded-2xl bg-surface/40 border border-border/60">
                <h4 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <Laptop className="h-5 w-5 text-primary" />
                  Requirements
                </h4>
                <ul className="space-y-3">
                  {selectedJob.requirements.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-text-secondary leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Training & Growth Opportunities */}
              <div className="p-6 rounded-2xl bg-surface/40 border border-border/60">
                <h4 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  Training &amp; Growth Opportunities
                </h4>
                <ul className="space-y-3">
                  {selectedJob.trainingAndGrowth.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-text-secondary leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-1" />
                      <span>
                        {item.highlight && (
                          <strong className="font-semibold text-text-primary">
                            {item.highlight}{" "}
                          </strong>
                        )}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stipend & Working Conditions */}
              <div className="p-6 rounded-2xl bg-surface/40 border border-border/60">
                <h4 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Stipend &amp; Working Conditions
                </h4>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedJob.conditions.map((cond) => (
                    <div
                      key={cond.label}
                      className="p-3 rounded-xl bg-background/80 border border-border/50"
                    >
                      <dt className="text-xs font-medium text-text-muted uppercase tracking-wider">
                        {cond.label}
                      </dt>
                      <dd className="text-sm font-semibold text-text-primary font-[family-name:var(--font-space-grotesk)] mt-1">
                        {cond.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Who Should Apply */}
            <div className="p-6 sm:p-8 rounded-2xl bg-surface/60 border border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h4 className="text-lg font-semibold text-text-primary flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Who Should Apply?
                </h4>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {selectedJob.whoShouldApply}
                </p>
                <p className="text-sm font-medium text-primary pt-1">
                  {selectedJob.closingNote}
                </p>
              </div>
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={() => handleApplyForJob(selectedJob)}
                rightIcon={<ArrowRight className="h-4 w-4" />}
                className="shrink-0"
              >
                Apply Now!
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form — 180 Traffic Director JS Widget */}
      <section id="apply-form" aria-labelledby="apply-heading" className="scroll-mt-28">
        <div className="max-w-4xl mx-auto glass p-6 sm:p-8 md:p-10 rounded-[var(--radius-card)] gradient-border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-border/60">
            <div>
              <span className="inline-block mb-2 text-xs font-semibold tracking-[0.2em] uppercase text-primary">
                Apply Now
              </span>
              <h3
                id="apply-heading"
                className="text-2xl font-semibold text-text-primary"
              >
                Submit Application
              </h3>
              <p className="text-sm text-text-secondary mt-1">
                Complete the application form below. All submissions are captured directly in our recruitment pipeline.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface/80 border border-border text-xs font-medium text-text-primary shrink-0">
              <span className="text-text-muted">Interested Role:</span>
              <span className="text-primary font-semibold">{applyRoleTitle}</span>
            </div>
          </div>

          {embedStatus === "loading" && (
            <div className="flex items-center justify-center gap-2.5 py-8 text-sm text-text-secondary">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span>Loading application form...</span>
            </div>
          )}

          {embedStatus === "error" && (
            <div className="p-6 rounded-2xl bg-surface/60 border border-border text-center space-y-3 mb-4">
              <p className="text-sm text-text-secondary">
                Unable to load the embedded application form right now (it may be blocked by a browser extension or network filter).
              </p>
              <Button
                href={`mailto:simplicion.com@gmail.com?subject=${encodeURIComponent(
                  `Job Application: ${applyRoleTitle}`
                )}`}
                variant="primary"
                size="md"
              >
                Apply via Email
              </Button>
            </div>
          )}

          <div ref={embedHostRef}>
            <div id={FORM_TARGET_ID} className="min-h-[120px]" />
          </div>
        </div>
      </section>
    </div>
  );
}
