"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { MessageCircle, ChevronRight } from "lucide-react";

type Severity = "Minimal" | "Mild" | "Moderate" | "Severe";

function getSeverity(score: number): Severity {
  if (score <= 5) return "Minimal";
  if (score <= 10) return "Mild";
  if (score <= 20) return "Moderate";
  return "Severe";
}

const messages: Record<Severity, string> = {
  Minimal: "You seem to be doing okay overall, with occasional low moods.",
  Mild: "You may be experiencing some emotional strain.",
  Moderate: "You might be going through a difficult phase consistently.",
  Severe: "You may be experiencing significant emotional distress.",
};

function ResultContent() {
  const searchParams = useSearchParams();
  const scoreParam = searchParams.get("score");
  const score = scoreParam ? parseInt(scoreParam, 10) : 0;
  
  const severity = getSeverity(score);
  const percentage = Math.min(100, Math.max(0, (score / 60) * 100));

  return (
    <div className="flex flex-col w-full max-w-md mx-auto pt-10 pb-20 px-4 animate-in fade-in zoom-in-95 duration-700 ease-out">
      
      <div className="text-center space-y-6 mb-16">
        <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-800">
          Here&apos;s where you stand
        </h1>
        <p className="text-lg text-neutral-500 font-light leading-relaxed">
          {messages[severity]}
        </p>
      </div>

      {/* Spectrum Visualization */}
      <div className="mb-16 relative">
        <div className="h-4 w-full rounded-full flex overflow-hidden shadow-inner bg-neutral-100">
          <div className="flex-1 bg-emerald-200 opacity-60"></div>
          <div className="flex-1 bg-amber-200 opacity-60"></div>
          <div className="flex-1 bg-orange-300 opacity-60"></div>
          <div className="flex-1 bg-rose-400 opacity-60"></div>
        </div>
        
        {/* Indicator */}
        <div 
          className="absolute top-1/2 -mt-3.5 w-7 h-7 bg-white border-2 border-neutral-800 rounded-full shadow-md transition-all duration-1000 ease-out flex items-center justify-center"
          style={{ left: `calc(${percentage}% - 14px)` }}
        >
          <div className="w-1.5 h-1.5 bg-neutral-800 rounded-full"></div>
        </div>

        {/* Labels */}
        <div className="flex justify-between text-[11px] uppercase tracking-wider text-neutral-400 font-semibold mt-4 px-2">
          <span>Minimal</span>
          <span>Mild</span>
          <span>Moderate</span>
          <span>Severe</span>
        </div>
      </div>

      <div className="text-center space-y-12">
        <p className="text-neutral-600 font-medium">
          Taking this step shows awareness and courage.
        </p>

        <Link
          href={`/contact?score=${score}&severity=${severity}`}
          className="group flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-neutral-800 text-white rounded-2xl shadow-sm hover:bg-neutral-700 hover:shadow-md transition-all duration-300 mx-auto"
        >
          <MessageCircle className="mr-2 w-5 h-5 opacity-80 group-hover:opacity-100 transition-all" />
          <span className="text-lg font-medium tracking-wide">Talk to someone</span>
          <ChevronRight className="ml-1 w-5 h-5 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>

      <p className="text-sm text-neutral-400 mt-20 text-center leading-relaxed">
        This is not a medical diagnosis. This tool is for self-reflection only. If you are in distress, please seek professional help.
      </p>

    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="p-8 text-neutral-400 text-sm text-center">Loading results...</div>}>
      <ResultContent />
    </Suspense>
  );
}
