import { RESUME, LINKS, type CVEntry } from "@/lib/content";

export const metadata = { title: "Resume" };

function Section({ title, entries }: { title: string; entries: CVEntry[] }) {
  const education = title === "Education";
  return (
    <section>
      <h2>{title}</h2>
      {entries.map(({ org, role, dates, location, href, bullets }) => (
        <div key={org} className="mt-[1.25em]">
          <div className="flex items-baseline justify-between">
            {title === "Projects" ? (
              <h3>
                {href ? <a href={href} className="link">{org} ↗</a> : org}
                {" – "}{role}
                <span className="text-[0.87em] font-normal italic"> | {location}</span>
              </h3>
            ) : (
              <h3>{education ? org : role}</h3>
            )}
            <span>{dates}</span>
          </div>
          {title !== "Projects" && (
            <div className="flex justify-between italic">
              <p>{education ? role : org}</p>
              <span>{location}</span>
            </div>
          )}
          <ul className="mt-[0.5em] space-y-[0.35em]">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-[0.8em]">
                <span aria-hidden="true" className="text-ink-muted">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default function ResumePage() {
  return (
    <div className="resume">
      <div className="flex items-baseline justify-between">
        <h1 className="work-title">Resume</h1>
        <a href={LINKS.resume} className="link" target="_blank" rel="noreferrer">
          PDF ↗
        </a>
      </div>
      <div className="resume-copy text-ink-soft">
        <Section title="Education" entries={RESUME.education} />
        <Section title="Experience" entries={RESUME.experience} />
        <Section title="Projects" entries={RESUME.projects} />
        <Section title="Leadership" entries={RESUME.leadership} />
        <section>
          <h2>Skills</h2>
          <dl className="mt-[1.25em] space-y-[0.35em]">
            {RESUME.skills.map(({ category, items }) => (
              <div key={category}>
                <dt className="inline font-medium text-ink">{category}:</dt>{" "}
                <dd className="inline">{items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
