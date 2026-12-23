import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/content";
import { Icon } from "@/components/Icons";
import NuansaDiagram from "@/components/NuansaDiagram";
import StoryExample from "@/components/StoryExample";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  return { title: project?.title ?? "Not found", description: project?.caption };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = PROJECTS[index];
  const { visual } = project;
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="case">
      <a href="/work#projects" className="text-action">
        <Icon name="left" /> All projects
      </a>
      <header>
        <h1>{project.title}</h1>
        {project.role && <div className="label">{project.role}</div>}
      </header>
      <div className="space-y-4">
        {project.paragraphs.map((paragraph, i) => (
          <p key={paragraph}>{project.cover && i === 0 && `${project.caption} `}{paragraph}</p>
        ))}
      </div>
      {project.evidence && <p className="evidence">{project.evidence}</p>}
      {project.details && (
        <ul>
          {project.details.map(({ name, description }) => (
            <li key={name}><strong>{name}.</strong> {description}</li>
          ))}
        </ul>
      )}
      {project.outcome && <p>{project.outcome}</p>}
      {visual === "architecture" ? (
        <figure className="architecture"><NuansaDiagram /></figure>
      ) : visual && ("image" in visual ? (
        <figure>
          <a href={visual.image.src} target="_blank" rel="noreferrer" className="full-image">
            <Image alt={visual.caption} src={visual.image} sizes="(max-width: 740px) 92vw, 660px" className="screenshot" />
          </a>
          <figcaption className="label">{visual.caption}</figcaption>
        </figure>
      ) : <StoryExample example={visual} />)}
      {project.links && (
        <div className="flex gap-5 mt-6">
          {project.links.map(({ label, href }) => (
            <a key={href} href={href} className="link" target="_blank" rel="noreferrer">{label}</a>
          ))}
        </div>
      )}
      <Link className="next-project" href={`/collection/${next.slug}`}>
        Next project <span>{next.title} <Icon name="right" /></span>
      </Link>
    </article>
  );
}
