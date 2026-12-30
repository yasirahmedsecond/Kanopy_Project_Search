import { EmptyState } from "@/components/EmptyState";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { SearchFilters } from "@/components/SearchFilters";
import { projects } from "@/data/projects";
import { requireUser } from "@/lib/require-user";
import { parseFilters, searchProjects } from "@/lib/search";

export default async function HomePage({ searchParams }: PageProps<"/">) {
  const { email } = await requireUser();
  const filters = parseFilters(await searchParams);
  const results = searchProjects(projects, filters);

  return (
    <>
      <Header email={email} />
      <main className="mx-auto max-w-5xl space-y-4 px-4 py-6">
        <SearchFilters {...filters} />
        <p className="text-sm text-slate-600" role="status">
          {results.length} of {projects.length} projects
        </p>
        {results.length === 0 ? (
          <EmptyState title="No projects found" message="Try a different search term or remove a filter." />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {results.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
