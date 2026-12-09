import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Project not found</h1>
      <p className="lede">That project doesn’t exist or was removed.</p>
      <Link href="/projects" className="back">
        Back to projects
      </Link>
    </>
  );
}
