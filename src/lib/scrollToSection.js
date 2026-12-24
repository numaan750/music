import { getHomePathFromPathname } from "@/lib/home-content";

export const PENDING_SECTION_KEY = "songlume:pending-section";

export function scrollToSection(sectionId, pathname = "/", router) {
  const homePath = getHomePathFromPathname(pathname);
  if (pathname !== homePath) {
    if (!router) {
      return false;
    }

    window.sessionStorage.setItem(PENDING_SECTION_KEY, sectionId);
    router.push(homePath, { scroll: false });
    return true;
  }

  const section = document.getElementById(sectionId);
  if (!section) {
    return false;
  }

  const navbarHeight =
    document.querySelector("[data-site-navbar]")?.offsetHeight ?? 0;
  const top =
    section.getBoundingClientRect().top + window.scrollY - navbarHeight;

  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  return true;
}

export function clearPendingSection() {
  window.sessionStorage.removeItem(PENDING_SECTION_KEY);
}

export function getPendingSection() {
  return window.sessionStorage.getItem(PENDING_SECTION_KEY);
}
