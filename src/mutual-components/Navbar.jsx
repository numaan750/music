"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { FaApple } from "react-icons/fa";
import { APP_STORE_URL } from "@/lib/links";
import {
  clearPendingSection,
  getPendingSection,
  scrollToSection as scrollToPageSection,
} from "@/lib/scrollToSection";
import {
  getHomeContent,
  getHomePathFromPathname,
  getHomeLocaleFromPathname,
} from "@/lib/home-content";

const navLinks = [
  { section: "home" },
  { section: "features" },
  { section: "templates" },
  { section: "faq" },
  { href: "/blog" },
  { section: "about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const content = getHomeContent(getHomeLocaleFromPathname(pathname));
  const homePath = getHomePathFromPathname(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const isProgrammaticScroll = useRef(false);
  const scrollEndHandler = useRef(null);
  const scrollTimer = useRef(null);

  const scrollToSection = useCallback(
    (sectionId) => {
      setMenuOpen(false);
      setIsHidden(false);

    if (pathname !== homePath) {
        return scrollToPageSection(sectionId, pathname, router);
      }

      const section = document.getElementById(sectionId);
      if (!section) {
        return scrollToPageSection(sectionId, pathname, router);
      }

      isProgrammaticScroll.current = true;

      if (scrollEndHandler.current) {
        window.removeEventListener("scrollend", scrollEndHandler.current);
      }
      if (scrollTimer.current) window.clearTimeout(scrollTimer.current);

      const finishScroll = () => {
        isProgrammaticScroll.current = false;
        window.removeEventListener("scrollend", finishScroll);
        scrollEndHandler.current = null;
        if (scrollTimer.current) window.clearTimeout(scrollTimer.current);
        scrollTimer.current = null;
      };

      scrollEndHandler.current = finishScroll;
      window.addEventListener("scrollend", finishScroll, { once: true });
      scrollTimer.current = window.setTimeout(finishScroll, 1500);

      return scrollToPageSection(sectionId, pathname, router);
    },
    [homePath, pathname, router],
  );

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY.current;

      if (currentScrollY <= 64) {
        setIsHidden(false);
      } else if (
        !isProgrammaticScroll.current &&
        Math.abs(scrollDifference) > 4
      ) {
        if (scrollDifference > 0) {
          setIsHidden(true);
          setMenuOpen(false);
        } else {
          setIsHidden(false);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollEndHandler.current) {
        window.removeEventListener("scrollend", scrollEndHandler.current);
      }
      if (scrollTimer.current) window.clearTimeout(scrollTimer.current);
    };
  }, []);

  useEffect(() => {
    if (pathname !== homePath) return;

    const pendingSection = getPendingSection();
    if (!pendingSection) return;

    const frameId = window.requestAnimationFrame(() => {
      if (scrollToSection(pendingSection)) {
        clearPendingSection();
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [homePath, pathname, scrollToSection]);

  const handleLogoClick = (event) => {
    if (pathname !== homePath) {
      return;
    }

    event.preventDefault();
    scrollToSection("home");
  };

  return (
    <header
      data-site-navbar
      lang={content.language}
      dir={content.direction || "ltr"}
      className={`sticky top-0 z-50 w-full bg-[#0D0D0D]/70 backdrop-blur-xl backdrop-saturate-150 py-5.5 transition-transform duration-300 ease-in-out ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mycontainer relative flex h-10 items-center justify-between gap-2">
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen
              ? content.navigation.closeMenu
              : content.navigation.openMenu
          }
          aria-expanded={menuOpen}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white transition hover:bg-white/15 xl:hidden"
        >
          {menuOpen ? <HiOutlineX size={30} /> : <HiOutlineMenu size={30} />}
        </button>

        {/* Logo */}
        <Link
          href={homePath}
          onClick={handleLogoClick}
          className="flex shrink-0 items-center gap-2 text-white max-sm:mr-auto max-sm:ml-1 sm:max-xl:absolute sm:max-xl:left-1/2 sm:max-xl:-translate-x-1/2"
        >
          <Image
            src="/Music-generation-Logo.png"
            alt="SongLume"
            width={192}
            height={192}
            priority
            className="h-10 w-10 sm:h-12 sm:w-12 object-contain rounded-[12px]"
          />

          <span className="whitespace-nowrap text-[14px] font-semibold max-[400px]:hidden xl:text-[16px]">
            {content.navigation.slogan}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="relative hidden shrink-0 items-center gap-1 rounded-full bg-[#FFFFFF]/14 px-3 py-2 backdrop-blur-md backdrop-saturate-150 xl:flex before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:border before:border-t-[#828282] before:border-x-[#757575] before:border-b-[#686868] before:[mask-image:linear-gradient(to_right,transparent,black_12px,black_calc(100%_-_12px),transparent)] before:content-['']">
          {navLinks.map((link, index) => {
            const name = content.navigation.links[index];
            const className = `whitespace-nowrap rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors cursor-pointer xl:text-[16px] ${
              index === 0
                ? "bg-[#A557F933] text-white"
                : "text-[#FFFFFF] hover:bg-[#A557F933]"
            }`;

            return link.section ? (
              <button
                key={name}
                type="button"
                onClick={() => scrollToSection(link.section)}
                className={className}
              >
                {name}
              </button>
            ) : (
              <Link key={name} href={link.href} className={className}>
                {name}
              </Link>
            );
          })}
        </nav>

        {/* Download App Button */}
        <Link
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={content.navigation.downloadLabel}
          className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white px-2 py-2 text-[12px] font-semibold text-black transition hover:bg-[#F1E9FF] sm:gap-2 sm:px-3 xl:text-[16px]"
        >
          <FaApple size={17} aria-hidden="true" className="mb-0.5" />
          <span>{content.navigation.download}</span>
        </Link>

        {/* Mobile / Tablet Dropdown */}
        {menuOpen && (
          <nav className="absolute left-0 right-0 top-full mt-[20px] rounded-2xl bg-white p-3 shadow-xl xl:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link, index) =>
                link.section ? (
                  <button
                    key={content.navigation.links[index]}
                    type="button"
                    onClick={() => scrollToSection(link.section)}
                    className={`w-full rounded-xl px-4 py-3 text-start text-[14px] font-medium transition-colors ${
                      index === 0
                        ? "bg-[#F1E9FF] text-[#6820C8]"
                        : "text-gray-800 hover:bg-[#F9F6FF]"
                    }`}
                  >
                    {content.navigation.links[index]}
                  </button>
                ) : (
                  <Link
                    key={content.navigation.links[index]}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-[14px] font-medium transition-colors ${
                      index === 0
                        ? "bg-[#F1E9FF] text-[#6820C8]"
                        : "text-gray-800 hover:bg-[#F9F6FF]"
                    }`}
                  >
                    {content.navigation.links[index]}
                  </Link>
                ),
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
