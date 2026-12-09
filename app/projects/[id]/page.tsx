import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/projects";
import FavoriteButton from "@/components/FavoriteButton";

// Server Component: loads the project, then renders the small client button.
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) notFound();

  return (
    <article>
      <Link href="/projects" className="back">
        Back to projects
      </Link>
      <h1>{project.name}</h1>
      <p className="status">{project.status}</p>
      <p className="lede">{project.description}</p>
      <FavoriteButton projectId={project.id} />
    </article>
  );
}
