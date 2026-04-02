"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { questions } from "@/data/questions";
import { ArrowRight, ChevronLeft } from "lucide-react";

function TestContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isForFriend = searchParams.get("friend") === "true";

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const question = questions[currentStep];

  const handleNext = () => {
    if (selectedOption === null) return;

    const newAnswers = [...answers, selectedOption];

    if (currentStep < questions.length - 1) {
      setAnswers(newAnswers);
      setSelectedOption(null);
      setCurrentStep((prev) => prev + 1);
    } else {
      // Finished
      const totalScore = newAnswers.reduce((sum, val) => sum + val, 0);
      router.push(`/result?score=${totalScore}`);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      const prevAnswers = [...answers];
      prevAnswers.pop();
      setAnswers(prevAnswers);
      setCurrentStep((prev) => prev - 1);
      setSelectedOption(null); // Reset or could retrieve from prevAnswers if we want
    } else {
      router.push("/");
    }
  };

  return (
    <div className="flex flex-col w-full max-w-md mx-auto pt-6 pb-20 px-4 min-h-[60vh]">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={handleBack}
          className="p-2 -ml-2 text-neutral-400 hover:text-neutral-700 transition-colors rounded-full hover:bg-neutral-100"
          aria-label="Go back"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <span className="text-sm font-medium text-neutral-500 tracking-wide">
          {currentStep + 1} / {questions.length}
        </span>
        <div className="w-10" /> {/* Spacer for centering */}
      </div>

      {isForFriend && (
        <div className="mb-6 p-3 bg-rose-50 border border-rose-100 rounded-xl text-center shadow-sm">
          <p className="text-sm text-rose-600 font-medium tracking-wide">
            You're taking this on behalf of someone you care about.
          </p>
        </div>
      )}

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-neutral-200 rounded-full mb-12 overflow-hidden">
        <div
          className="h-full bg-neutral-800 transition-all duration-500 ease-out"
          style={{ width: `${((currentStep) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Container */}
      <div key={currentStep} className="flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out">
        <h2 className="text-2xl sm:text-3xl font-light text-neutral-800 mb-8 leading-snug">
          {question.text}
        </h2>

        <div className="space-y-3 mb-12">
          {question.options.map((option) => (
            <button
              key={option.value}
              onClick={() => setSelectedOption(option.value)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                selectedOption === option.value
                  ? "bg-neutral-800 border-neutral-800 text-white shadow-md scale-[1.02]"
                  : "bg-white border-neutral-200 text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
              }`}
            >
              <span className="text-base font-medium">{option.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-auto flex justify-end">
          <button
            onClick={handleNext}
            disabled={selectedOption === null}
            className={`flex items-center px-8 py-4 rounded-2xl transition-all duration-300 shadow-sm ${
              selectedOption !== null
                ? "bg-neutral-800 text-white hover:bg-neutral-700 hover:shadow-md cursor-pointer"
                : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
            }`}
          >
            <span className="text-lg font-medium tracking-wide">
              {currentStep === questions.length - 1 ? "Finish" : "Continue"}
            </span>
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>

    </div>
  );
}

export default function TestPage() {
  return (
    <Suspense fallback={<div className="p-8 text-neutral-400 text-sm">Loading...</div>}>
      <TestContent />
    </Suspense>
  );
}
