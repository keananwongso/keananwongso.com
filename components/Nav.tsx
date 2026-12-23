"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const pages = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Resume", href: "/resume" },
];

export default function Nav() {
  const path = usePathname();
  const router = useRouter();
  const section = path.startsWith("/collection/") ? "/work" : path;
  const active = pages.findIndex((page) => page.href === section);

  useEffect(() => {
    if (path !== "/") return;
    const followOldLink = () => {
      if (location.hash === "#projects" || location.hash === "#experience") {
        router.replace(`/work${location.hash}`);
      }
    };
    followOldLink();
    window.addEventListener("hashchange", followOldLink);
    return () => window.removeEventListener("hashchange", followOldLink);
  }, [path, router]);

  return (
    <nav className="dock" aria-label="Main">
      {active >= 0 && (
        <span className="dock-current" aria-hidden="true" style={{ transform: `translateX(${active * 100}%)` }} />
      )}
      {pages.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={path === href ? "page" : section === href ? "location" : undefined}
          onNavigate={() => window.scrollTo({ top: 0, behavior: "instant" })}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
