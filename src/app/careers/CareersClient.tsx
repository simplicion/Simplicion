"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  IndianRupee,
  Loader2,
  MapPin,
  Share2,
  TrendingUp,
  Video,
} from "lucide-react";
import { CAREER_OPENINGS } from "@/constants";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import type { JobPosting } from "@/types";
import { JobDetailsBottomSheet } from "./JobDetailsBottomSheet";

const FORM_SLUG = "hj36z3twp5";
const FORM_TARGET_ID = `form-container-${FORM_SLUG}`;
const FORM_EMBED_SRC = "https://www.180trafficdirector.pro/form-embed.js";

const JOB_ICONS: Record<JobPosting["icon"], React.ReactNode> = {
  video: <Video className="h-6 w-6" />,
  "share-2": <Share2 className="h-6 w-6" />,
  "trending-up": <TrendingUp className="h-6 w-6" />,
};

export function CareersClient() {
  const [activeSheetJob, setActiveSheetJob] = useState<JobPosting | null>(null);
  const [applyRoleTitle, setApplyRoleTitle] = useState<string>(CAREER_OPENINGS[0].title);
  const [embedStatus, setEmbedStatus] = useState<"loading" | "ready" | "error">("loading");
  const embedHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = embedHostRef.current;
    if (!host) return;

    const container = document.getElementById(FORM_TARGET_ID);
    if (container) {
      container.innerHTML = "";
    }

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

  const handleOpenDetails = (job: JobPosting) => {
    setActiveSheetJob(job);
  };

  const handleApplyForJob = (job: JobPosting) => {
    setActiveSheetJob(null);
    setApplyRoleTitle(job.title);
    requestAnimationFrame(() => {
      document.getElementById("apply-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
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
            const isSheetOpen = activeSheetJob?.id === job.id;
            return (
              <div key={job.id} id={job.id} className="h-full">
                <GlassCard
                  hover
                  glow={isSheetOpen}
                  gradientBorder
                  className={cn(
                    "h-full flex flex-col justify-between transition-all duration-300",
                    isSheetOpen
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
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenDetails(job)}
                      className="flex-1"
                    >
                      View Details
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

      {/* Job Details Bottom Sheet (PC & Mobile) */}
      <JobDetailsBottomSheet
        job={activeSheetJob}
        allJobs={CAREER_OPENINGS}
        onSelectJob={setActiveSheetJob}
        onClose={() => setActiveSheetJob(null)}
        onApply={handleApplyForJob}
      />
    </div>
  );
}
