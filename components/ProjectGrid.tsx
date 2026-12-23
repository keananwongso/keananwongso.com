import Link from "next/link";
import { FEATURED_PROJECTS } from "@/lib/content";
import ProjectArt from "./ProjectArt";

export default function ProjectGrid() {
  return (
    <div className="projects">
      {FEATURED_PROJECTS.map(({ slug, cover, title, caption }) => (
        <Link className="project" key={slug} href={`/collection/${slug}`}>
          {cover && <div className="cover"><ProjectArt cover={cover} /></div>}
          <h3>{title}</h3>
          <p>{caption}</p>
        </Link>
      ))}
    </div>
  );
}
