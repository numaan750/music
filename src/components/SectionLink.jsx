"use client";

import { usePathname, useRouter } from "next/navigation";
import { scrollToSection } from "@/lib/scrollToSection";
import { getHomePathFromPathname } from "@/lib/home-content";

export default function SectionLink({
  id,
  targetPath,
  className,
  children,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const href =
    targetPath === "/" ? getHomePathFromPathname(pathname) : targetPath;

  function handleClick(event) {
    event.preventDefault();

    if (targetPath) {
      scrollToSection(id, pathname, router);
      return;
    }

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <a
      href={href || `#${id}`}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
