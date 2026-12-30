import type { ProjectStatus } from "@/lib/types";

const styles: Record<ProjectStatus, string> = {
  open: "bg-emerald-100 text-emerald-800",
  "in progress": "bg-sky-100 text-sky-800",
  awarded: "bg-amber-100 text-amber-800",
  closed: "bg-slate-200 text-slate-700",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}
