import Link from "next/link";
import { StatusBadge } from "@/components/StatusBadge";
import { formatBudget, formatDate } from "@/lib/format";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="flex h-full flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 hover:border-emerald-600"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-semibold">{project.title}</h2>
        <StatusBadge status={project.status} />
      </div>
      <p className="text-sm text-slate-600">
        {project.organization} · <span className="capitalize">{project.type}</span>
      </p>
      <p className="line-clamp-2 text-sm">{project.description}</p>
      <p className="mt-auto pt-2 text-sm text-slate-600">
        {formatBudget(project.budget)} · Due {formatDate(project.deadline)}
      </p>
    </Link>
  );
}
