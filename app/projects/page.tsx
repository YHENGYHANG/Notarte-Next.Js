import { getProjects } from "@/lib/projects";
import ProjectSearch from "@/components/ProjectSearch";

// Server Component (no client directive in this file).
// It reads the data on the server and hands it to the client search box as a prop.
export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <h1>Projects</h1>
      <p className="lede">Search by name or description.</p>
      <ProjectSearch projects={projects} />
    </>
  );
}
