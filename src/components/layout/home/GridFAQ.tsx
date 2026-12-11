"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  HelpCircle,
  PhoneCall,
  ShieldAlert,
  Zap,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FAQItem {
  question: string;
  answer: string;
  category: "General" | "Rotational Shedding" | "Emergency & Safety";
}

const FAQS: FAQItem[] = [
  {
    category: "Rotational Shedding",
    question: "Why does rotational load shedding happen during peak hours?",
    answer:
      "When total electricity demand exceeds available generation capacity, the national grid frequency drops below the critical 50 Hz threshold. To prevent a catastrophic total system collapse (blackout), the automated dispatch algorithm temporarily curtails power to specific non-critical feeders in fair, rotating intervals.",
  },
  {
    category: "Rotational Shedding",
    question: "How does the system ensure no single area is unfairly burdened?",
    answer:
      "PowerGrid uses an equitable rotation algorithm that continuously logs the cumulative outage minutes for each 11kV feeder. Feeders that experienced curtailment earlier in the day are deprioritized, rotating the deficit to feeders with the lowest accumulated outage hours.",
  },
  {
    category: "Emergency & Safety",
    question:
      "Are critical institutions like hospitals and water pumps ever disconnected?",
    answer:
      "No. Tier-1 critical infrastructure—including major public and specialized hospitals, municipal water treatment and pumping stations, and key transport hubs—are flagged as 'Exempt Priority Lines' in SCADA and automatically bypassed during rotational curtailment.",
  },
  {
    category: "Emergency & Safety",
    question:
      "What should I do if a transformer sparks, explodes, or a high-voltage wire drops?",
    answer:
      "Immediately stay at least 30 feet away from any downed wire. Do not touch adjacent fences or water puddles. Submit an urgent hazard report via our Outage Portal or call the National 24/7 Grid Emergency Hotline at 16120 immediately for remote line isolation.",
  },
  {
    category: "General",
    question:
      "How can consumers receive advance SMS alerts about scheduled power cuts?",
    answer:
      "Consumers can register their meter number and feeder zone on the portal. The system automatically triggers SMS broadcasts 30 minutes prior to planned rotational curtailments, stating the expected duration and target restoration time.",
  },
];

export const GridFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="border-b border-border/40 bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-500">
            <HelpCircle className="h-3.5 w-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            Grid Operations &amp; Consumer Guide
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about national load balancing, scheduled
            curtailment cycles, and emergency power restoration.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mt-12 space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition-all duration-200 ${
                  isOpen
                    ? "border-amber-500/40 bg-card shadow-sm"
                    : "border-border/60 bg-card/60 hover:border-border"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between p-5 text-left font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  <span className="text-base sm:text-lg pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted/50 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 bg-amber-500/10 text-amber-500 border-amber-500/30"
                        : "text-muted-foreground"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-border/40 px-5 pb-5 pt-3 animate-in fade-in slide-in-from-top-1">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-[10px] font-medium text-foreground/70">
                        {faq.category}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Emergency Hotline Contact Box */}
        <div className="mt-12 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <ShieldAlert className="h-4 w-4" />
                24/7 Emergency Dispatch Helpline
              </div>
              <h3 className="mt-1 text-xl font-bold text-foreground">
                Witnessed a Tripped Circuit or Downed Line?
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                Emergency teams stand by for immediate line de-energization and
                field technician deployment.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/outage"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 font-semibold bg-amber-500 text-slate-950 hover:bg-amber-600",
                )}
              >
                <Zap className="mr-2 h-4 w-4" />
                View Outage Logs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GridFAQ;
