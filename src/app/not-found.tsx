import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start justify-center px-4 py-24 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-wider text-[#e68a2e]">
        ERR // 404 NOT FOUND
      </p>
      <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#eceff4]">
        Requested Page Not Found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#a7b0be] leading-relaxed">
        The route or project case study you requested does not exist or has been
        moved.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded bg-[#e68a2e] px-5 py-2.5 text-sm font-semibold text-[#0b0d10] hover:bg-[#f39c3d] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded border border-[#343d4d] bg-[#12151b] px-5 py-2.5 text-sm font-medium text-[#eceff4] hover:border-[#e68a2e]/50 transition-colors"
        >
          <span>Browse Projects</span>
        </Link>
      </div>
    </div>
  );
}
