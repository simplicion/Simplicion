"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  IndianRupee,
  Laptop,
  MapPin,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { JobPosting } from "@/types";

interface JobDetailsBottomSheetProps {
  job: JobPosting | null;
  allJobs: JobPosting[];
  onSelectJob: (job: JobPosting) => void;
  onClose: () => void;
  onApply: (job: JobPosting) => void;
}

export function JobDetailsBottomSheet({
  job,
  allJobs,
  onSelectJob,
  onClose,
  onApply,
}: JobDetailsBottomSheetProps) {
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!job) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [job, onClose]);

  useEffect(() => {
    if (job && scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [job]);

  return (
    <AnimatePresence>
      {job && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Bottom Sheet Panel (PC & Mobile) */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bottom-sheet-jd-title"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative z-10 w-full max-w-4xl mx-auto",
              "max-h-[90vh] sm:max-h-[86vh] flex flex-col",
              "bg-background border-t border-x border-border",
              "rounded-t-[28px] shadow-[0_-16px_50px_rgba(15,23,42,0.14)]",
              "overflow-hidden"
            )}
          >
            {/* Drag Handle & Sticky Header */}
            <div className="shrink-0 px-5 sm:px-8 pt-3 pb-4 border-b border-border/60 bg-background/95 backdrop-blur-md">
              <div
                className="w-12 h-1.5 rounded-full bg-border mx-auto mb-4"
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                      {job.company}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success font-[family-name:var(--font-space-grotesk)]">
                      {job.openings} Post Available
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-surface border border-border text-text-secondary">
                      {job.jobType}
                    </span>
                  </div>

                  <h3
                    id="bottom-sheet-jd-title"
                    className="font-[family-name:var(--font-michroma)] text-lg sm:text-xl md:text-2xl tracking-wide uppercase text-text-primary"
                  >
                    Job Description &ndash; {job.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close job details"
                  className="p-2.5 rounded-xl bg-surface/60 border border-border/80 text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors cursor-pointer shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Quick Switcher inside Bottom Sheet */}
              <div className="flex flex-wrap items-center gap-2 mt-4">
                {allJobs.map((item) => {
                  const active = item.id === job.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectJob(item)}
                      className={cn(
                        "px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer border",
                        active
                          ? "bg-primary text-white border-primary shadow-[0_0_16px_rgba(37,99,235,0.22)]"
                          : "bg-surface/50 text-text-secondary border-border hover:text-text-primary hover:bg-surface-hover"
                      )}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-8"
            >
              {/* Key Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface/50 border border-border/60">
                  <Briefcase className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-text-muted font-semibold">
                      Job Type
                    </p>
                    <p className="text-sm font-medium text-text-primary mt-0.5">
                      {job.jobType}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface/50 border border-border/60">
                  <IndianRupee className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-text-muted font-semibold">
                      Stipend
                    </p>
                    <p className="text-sm font-medium text-text-primary font-[family-name:var(--font-space-grotesk)] mt-0.5">
                      {job.stipend}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface/50 border border-border/60">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-text-muted font-semibold">
                      Location
                    </p>
                    <p className="text-sm font-medium text-text-primary mt-0.5">
                      {job.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface/50 border border-border/60">
                  <Calendar className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-text-muted font-semibold">
                      Working Days
                    </p>
                    <p className="text-sm font-medium text-text-primary mt-0.5">
                      {job.workingDays}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface/50 border border-border/60">
                  <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-text-muted font-semibold">
                      Working Hours
                    </p>
                    <p className="text-sm font-medium text-text-primary font-[family-name:var(--font-space-grotesk)] mt-0.5">
                      {job.workingHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface/50 border border-border/60">
                  <Laptop className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-text-muted font-semibold">
                      Personal Laptop
                    </p>
                    <p className="text-sm font-medium text-text-primary mt-0.5">
                      Mandatory
                    </p>
                  </div>
                </div>
              </div>

              {/* About */}
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-text-primary mb-2.5">
                  About {job.company}
                </h4>
                <div className="space-y-2.5 text-sm sm:text-base text-text-secondary leading-relaxed">
                  {job.about.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Roles & Responsibilities */}
                <div className="p-5 rounded-2xl bg-surface/40 border border-border/60">
                  <h4 className="text-base font-semibold text-text-primary mb-3.5 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Roles &amp; Responsibilities
                  </h4>
                  <ul className="space-y-2.5">
                    {job.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements */}
                <div className="p-5 rounded-2xl bg-surface/40 border border-border/60">
                  <h4 className="text-base font-semibold text-text-primary mb-3.5 flex items-center gap-2">
                    <Laptop className="h-4 w-4 text-primary" />
                    Requirements
                  </h4>
                  <ul className="space-y-2.5">
                    {job.requirements.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Training & Growth Opportunities */}
                <div className="p-5 rounded-2xl bg-surface/40 border border-border/60">
                  <h4 className="text-base font-semibold text-text-primary mb-3.5 flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    Training &amp; Growth Opportunities
                  </h4>
                  <ul className="space-y-2.5">
                    {job.trainingAndGrowth.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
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
                <div className="p-5 rounded-2xl bg-surface/40 border border-border/60">
                  <h4 className="text-base font-semibold text-text-primary mb-3.5 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    Stipend &amp; Working Conditions
                  </h4>
                  <dl className="grid grid-cols-2 gap-3">
                    {job.conditions.map((cond) => (
                      <div
                        key={cond.label}
                        className="p-3 rounded-xl bg-background/90 border border-border/50"
                      >
                        <dt className="text-[11px] font-medium text-text-muted uppercase tracking-wider">
                          {cond.label}
                        </dt>
                        <dd className="text-xs sm:text-sm font-semibold text-text-primary font-[family-name:var(--font-space-grotesk)] mt-1">
                          {cond.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Who Should Apply */}
              <div className="p-5 rounded-2xl bg-surface/60 border border-border space-y-2">
                <h4 className="text-base font-semibold text-text-primary flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  Who Should Apply?
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {job.whoShouldApply}
                </p>
                <p className="text-sm font-medium text-primary pt-1">
                  {job.closingNote}
                </p>
              </div>
            </div>

            {/* Sticky Footer CTA */}
            <div className="shrink-0 px-5 sm:px-8 py-4 border-t border-border/60 bg-background/95 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-text-secondary font-[family-name:var(--font-space-grotesk)]">
                {job.stipend} &bull; {job.duration} &bull; {job.location}
              </p>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={onClose}
                  className="flex-1 sm:flex-initial"
                >
                  Close
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => onApply(job)}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  className="flex-1 sm:flex-initial"
                >
                  Apply Now
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
