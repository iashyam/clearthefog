"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Send, Loader2 } from "lucide-react";

function ContactForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const score = parseInt(searchParams.get("score") || "0", 10);
  const severity = searchParams.get("severity") || "Minimal";

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
      score,
      severity,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to submit form");
      }

      router.push("/thank-you");
    } catch (err: any) {
      setError("Something went wrong. Please try again later.");
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto pt-10 pb-20 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-light text-neutral-800 mb-4 tracking-tight">
          Talk to someone
        </h1>
        <p className="text-neutral-500 font-light">
          We are here to listen. Share a few details and someone from Clear the Fog will reach out to you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-neutral-100">
        
        {error && (
          <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl text-center">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium text-neutral-700 ml-1">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-transparent transition-all placeholder:text-neutral-400"
            placeholder="Jane Doe"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-neutral-700 ml-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-transparent transition-all placeholder:text-neutral-400"
            placeholder="jane@example.com"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="block text-sm font-medium text-neutral-700 ml-1">
            Optional Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-transparent transition-all resize-none placeholder:text-neutral-400"
            placeholder="Any context you'd like to share gently..."
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center p-4 bg-neutral-800 text-white rounded-xl shadow-sm hover:bg-neutral-700 hover:shadow-md transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed group mt-4"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <span className="font-medium tracking-wide">Send securely</span>
              <Send className="ml-2 w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </>
          )}
        </button>

      </form>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="p-8 text-neutral-400 text-sm text-center">Loading form...</div>}>
      <ContactForm />
    </Suspense>
  );
}
