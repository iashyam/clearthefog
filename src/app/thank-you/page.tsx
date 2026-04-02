import Link from "next/link";
import { CheckCircle2, Home } from "lucide-react";

export default function ThankYouPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto text-center mt-20 space-y-10 animate-in fade-in zoom-in duration-700 ease-out">
      
      <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-emerald-500 shadow-sm">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-6">
        <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-800">
          Thank you.
        </h1>
        <p className="text-lg text-neutral-500 font-light leading-relaxed px-4">
          Someone from Clear the Fog will connect with you soon.
        </p>
      </div>

      <div className="pt-10 w-full">
        <Link
          href="/"
          className="group flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-white text-neutral-700 border border-neutral-200 rounded-2xl shadow-sm hover:bg-neutral-50 hover:border-neutral-300 transition-all duration-300 mx-auto"
        >
          <Home className="mr-2 w-5 h-5 text-neutral-400 group-hover:text-neutral-600 transition-all" />
          <span className="text-lg font-medium tracking-wide">Return home</span>
        </Link>
      </div>

    </div>
  );
}
