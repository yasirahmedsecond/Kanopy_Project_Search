export const PROJECT_TYPES = ["government", "software"] as const;
export const PROJECT_STATUSES = ["open", "in progress", "awarded", "closed"] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export interface Project {
  id: string;
  title: string;
  organization: string;
  type: ProjectType;
  status: ProjectStatus;
  /** Australian dollars */
  budget: number;
  /** ISO date, YYYY-MM-DD */
  deadline: string;
  tags: string[];
  description: string;
}
