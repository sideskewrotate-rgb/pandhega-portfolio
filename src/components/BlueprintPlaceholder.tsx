import { FileCode2 } from "lucide-react";

interface BlueprintPlaceholderProps {
  projectId: string;
  domain: string;
  label?: string;
  note?: string;
}

export function BlueprintPlaceholder({
  projectId,
  domain,
  label = "Visual Artifact Pending Upload",
  note = "No unverified stock imagery is used. Real screenshots, diagrams, or rendered outputs will replace this frame once supplied.",
}: BlueprintPlaceholderProps) {
  return (
    <div
      role="region"
      aria-label={`${projectId} visual evidence placeholder`}
      className="relative overflow-hidden rounded-lg border border-[#232934] bg-[#0f1217] bg-cad-grid p-6 sm:p-8"
    >
      {/* Subtle CAD corner registration marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#e68a2e]/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-[#e68a2e]/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#e68a2e]/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#e68a2e]/50"
      />

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#232934] bg-[#12151b] text-[#e68a2e]">
            <FileCode2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#e68a2e]">
              {projectId} // {domain}
            </p>
            <p className="mt-1 text-sm font-medium text-[#eceff4]">{label}</p>
            <p className="mt-1 max-w-2xl text-xs text-[#a7b0be] leading-relaxed">
              {note}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded border border-[#232934] bg-[#12151b] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#7b8698]">
          Placeholder Frame
        </span>
      </div>
    </div>
  );
}
