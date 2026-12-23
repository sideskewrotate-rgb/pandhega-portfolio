import {
  CheckCircle2,
  Check,
  Wrench,
  Compass,
  Microscope,
  FlaskConical,
} from "lucide-react";
import type { ProjectStatus } from "@/lib/types";

const STATUS_STYLES: Record<
  ProjectStatus,
  {
    classes: string;
    Icon: typeof CheckCircle2;
  }
> = {
  "Implemented & Tested": {
    classes: "border-[#34C759]/35 bg-[#34C759]/10 text-[#34C759]",
    Icon: CheckCircle2,
  },
  Implemented: {
    classes: "border-sky-400/35 bg-sky-400/10 text-sky-300",
    Icon: Check,
  },
  "In Development": {
    classes: "border-[#F0B429]/40 bg-[#F0B429]/10 text-[#F0B429]",
    Icon: Wrench,
  },
  Concept: {
    classes: "border-indigo-400/35 bg-indigo-400/10 text-indigo-300",
    Icon: Compass,
  },
  Research: {
    classes: "border-violet-400/35 bg-violet-400/10 text-violet-300",
    Icon: Microscope,
  },
  Exploration: {
    classes: "border-[#363B42] bg-[#1D2024] text-[#AEB5BD]",
    Icon: FlaskConical,
  },
};

export function ProjectStatusBadge({
  status,
  compact = false,
}: {
  status: ProjectStatus;
  compact?: boolean;
}) {
  const { classes, Icon } = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border font-mono uppercase tracking-wider ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      } ${classes}`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
