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
  label = "Conceptual Technical Frame — No Fabricated Screenshot",
  note = "Real screenshots, architecture diagrams, or rendered outputs are shown only when verified.",
}: BlueprintPlaceholderProps) {
  return (
    <div
      role="region"
      aria-label={`${projectId} technical visual placeholder`}
      className="relative overflow-hidden rounded-sm border border-[#363B42] bg-[#1D2024] bg-cad-grid p-6 sm:p-8"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#F28C28]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-[#F28C28]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#F28C28]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#F28C28]/60"
      />

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#363B42] bg-[#24282D] text-[#F28C28]">
            <FileCode2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#F28C28]">
              {projectId} // {domain}
            </p>
            <p className="mt-1 text-sm font-medium text-[#D8DEE5]">{label}</p>
            <p className="mt-1 max-w-2xl text-xs text-[#AEB5BD] leading-relaxed">
              {note}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-sm border border-[#363B42] bg-[#24282D] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#AEB5BD]">
          Conceptual Frame
        </span>
      </div>
    </div>
  );
}
