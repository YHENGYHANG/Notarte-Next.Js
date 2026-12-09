export type Project = {
  id: string;
  name: string;
  description: string;
  status: "Active" | "Planning" | "Done";
};

const projects: Project[] = [
  {
    id: "harbor-dashboard",
    name: "Harbor Dashboard",
    description: "A live view of cargo arrivals for a small port authority.",
    status: "Active",
  },
  {
    id: "recipe-box",
    name: "Recipe Box",
    description: "Save, tag and scale family recipes from any device.",
    status: "Done",
  },
  {
    id: "trail-notes",
    name: "Trail Notes",
    description: "Offline-first hiking journal with maps and photo logs.",
    status: "Planning",
  },
  {
    id: "budget-buddy",
    name: "Budget Buddy",
    description: "Track monthly spending and share budgets with roommates.",
    status: "Active",
  },
  {
    id: "study-planner",
    name: "Study Planner",
    description: "Turn exam dates into a daily revision schedule.",
    status: "Planning",
  },
  {
    id: "garden-log",
    name: "Garden Log",
    description: "Watering reminders and growth notes for every plant.",
    status: "Done",
  },
];

// In a real app these would hit a database or API.
export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProject(id: string): Promise<Project | undefined> {
  return projects.find((p) => p.id === id);
}
