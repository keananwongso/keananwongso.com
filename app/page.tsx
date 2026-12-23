import ContactLinks from "@/components/ContactLinks";
import { INTRO } from "@/lib/content";
import Landscape from "@/components/Landscape";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={`home ${styles.layout}`}>
      <section className="intro" id="contact">
        <h1>{INTRO.heading}</h1>
        <p className="intro-body">{INTRO.introduction}</p>
        <p className="intro-body">{INTRO.body}</p>
        <p>
          <span className={styles.mobile}>{INTRO.mobileIntroduction}</span>
          {INTRO.currentRole.text}{" "}
          <a className="link" href={INTRO.currentRole.link.href} target="_blank" rel="noreferrer">
            {INTRO.currentRole.link.label}
          </a>.
        </p>
        <ContactLinks />
      </section>
      <Landscape />
    </div>
  );
}
