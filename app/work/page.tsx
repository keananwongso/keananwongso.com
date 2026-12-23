import Image from "next/image";
import Link from "next/link";
import { EXPERIENCE, LEADERSHIP, SIDE_PROJECTS, type Role } from "@/lib/content";
import ProjectGrid from "@/components/ProjectGrid";

export const metadata = { title: "Work" };

function Roles({ entries }: { entries: Role[] }) {
  return entries.map(({ company, logo, role, href, dates }) => (
    <div className="job" key={company}>
      <span className="job-logo">
        <Image src={logo} alt="" width={30} height={30} />
      </span>
      <div>
        <h3>
          {href ? (
            <Link href={href} target={href.startsWith("https://") ? "_blank" : undefined} rel="noreferrer">
              {company}
            </Link>
          ) : (
            company
          )}
        </h3>
        {role && <p>{role}</p>}
      </div>
      <span className="label">{dates}</span>
    </div>
  ));
}

export default function Work() {
  return (
    <>
      <h1 className="work-title">Work</h1>
      <section id="experience" className="role-group">
        <h2>Experience</h2>
        <Roles entries={EXPERIENCE} />
      </section>
      <section className="role-group community">
        <h2>Community</h2>
        <Roles entries={LEADERSHIP} />
      </section>
      <section id="projects" className="role-group">
        <h2>Projects</h2>
        <ProjectGrid />
        {SIDE_PROJECTS.map(({ slug, title, caption }) => (
          <Link key={slug} className="project-row" href={`/collection/${slug}`}>
            <h3>{title}</h3>
            <p>{caption}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
