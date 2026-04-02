import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md text-center mt-12 space-y-10 animate-in fade-in zoom-in duration-700 ease-out">
      
      <div className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-neutral-800">
          Clear the Fog
        </h1>
        <p className="text-lg text-neutral-500 font-light">
          Taking the first step matters.
        </p>
      </div>

      <div className="space-y-4 w-full flex flex-col items-center">
        <Link
          href="/test"
          className="group flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-neutral-800 text-white rounded-2xl shadow-sm hover:bg-neutral-700 hover:shadow-md transition-all duration-300"
        >
          <span className="text-lg font-medium">Begin gently</span>
          <ArrowRight className="ml-2 w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
        </Link>
        <Link
          href="/test?friend=true"
          className="group flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-white text-neutral-700 border border-neutral-200 rounded-2xl shadow-sm hover:bg-neutral-50 hover:border-neutral-300 transition-all duration-300"
        >
          <Heart className="mr-2 w-5 h-5 text-rose-400 opacity-70 group-hover:opacity-100 transition-all" />
          <span className="text-lg font-medium">Take this for a friend</span>
        </Link>
      </div>

      <p className="text-sm text-neutral-400 max-w-xs mt-12 leading-relaxed">
        This is not a medical diagnosis. This tool is for self-reflection only. If you are in distress, please seek professional help.
      </p>

    </div>
  );
}
