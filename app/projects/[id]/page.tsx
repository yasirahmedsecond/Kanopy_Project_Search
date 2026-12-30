import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { StatusBadge } from "@/components/StatusBadge";
import { projects } from "@/data/projects";
import { formatBudget, formatDate } from "@/lib/format";
import { requireUser } from "@/lib/require-user";

export default async function ProjectPage({ params }: PageProps<"/projects/[id]">) {
  const { email } = await requireUser();
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();

  const facts = [
    ["Organisation", project.organization],
    ["Type", project.type[0].toUpperCase() + project.type.slice(1)],
    ["Budget", formatBudget(project.budget)],
    ["Deadline", formatDate(project.deadline)],
  ];

  return (
    <>
      <Header email={email} />
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-6">
        <Link href="/" className="text-sm text-emerald-700 underline">
          ← All projects
        </Link>
        <article className="space-y-5 rounded-lg border border-slate-200 bg-white p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h1 className="text-2xl font-semibold">{project.title}</h1>
            <StatusBadge status={project.status} />
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <p>{project.description}</p>
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-sm">{tag}</li>
            ))}
          </ul>
        </article>
      </main>
    </>
  );
}
