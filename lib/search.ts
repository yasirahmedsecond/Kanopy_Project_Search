import { PROJECT_STATUSES, PROJECT_TYPES, type Project } from "@/lib/types";

export interface Filters {
  q: string;
  type: string;
  status: string;
}

type SearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

const oneOf = (value: string, options: readonly string[]) =>
  options.includes(value) ? value : "";

export function parseFilters(params: SearchParams): Filters {
  return {
    q: first(params.q).trim().slice(0, 100),
    type: oneOf(first(params.type), PROJECT_TYPES),
    status: oneOf(first(params.status), PROJECT_STATUSES),
  };
}

/** Every word in the query must appear somewhere in the project's text. */
export function searchProjects(projects: Project[], { q, type, status }: Filters): Project[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);

  return projects.filter((project) => {
    if (type && project.type !== type) return false;
    if (status && project.status !== status) return false;

    const text = [project.title, project.organization, project.description, ...project.tags]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
