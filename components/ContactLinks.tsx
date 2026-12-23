import { CONTACT } from "@/lib/content";

export default function ContactLinks() {
  return (
    <nav className="contacts" aria-label="Contact">
      {CONTACT.map(({ label, href }) => (
        <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
          {label}
        </a>
      ))}
    </nav>
  );
}
