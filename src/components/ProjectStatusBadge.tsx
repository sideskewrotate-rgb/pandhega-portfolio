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
    classes: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    Icon: CheckCircle2,
  },
  Implemented: {
    classes: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    Icon: Check,
  },
  "In Development": {
    classes: "border-amber-500/35 bg-amber-500/10 text-amber-300",
    Icon: Wrench,
  },
  Concept: {
    classes: "border-indigo-400/30 bg-indigo-400/10 text-indigo-300",
    Icon: Compass,
  },
  Research: {
    classes: "border-violet-400/30 bg-violet-400/10 text-violet-300",
    Icon: Microscope,
  },
  Exploration: {
    classes: "border-zinc-500/35 bg-zinc-500/10 text-zinc-300",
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
      className={`inline-flex items-center gap-1.5 rounded border font-mono uppercase tracking-wider ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      } ${classes}`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
