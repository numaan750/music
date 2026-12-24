"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaApple } from "react-icons/fa";
import { APP_STORE_URL } from "@/lib/links";
import { scrollToSection } from "@/lib/scrollToSection";
import { FaHeart } from "react-icons/fa6";
import {
  getHomeContent,
  getHomePathFromPathname,
  getHomeLocaleFromPathname,
} from "@/lib/home-content";

const navLinks = [
  { section: "home" },
  { href: "/blog" },
  { href: "/privacy-policy" },
  { href: "/terms-and-conditions" },
  { section: "contact" },
];

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const content = getHomeContent(getHomeLocaleFromPathname(pathname));
  const homePath = getHomePathFromPathname(pathname);

  const handleHomeClick = (event) => {
    if (pathname !== homePath) {
      return;
    }

    event.preventDefault();
    scrollToSection("home", pathname, router);
  };

  return (
    <footer
      lang={content.language}
      dir={content.direction || "ltr"}
      className="w-full"
    >
      {/* Download App */}
      <div className="bg-gradient-to-b from from-50% to-[#8A36F6] to-50%">
        <div className="mycontainer">
          <div className="mx-auto max-w-full bg-[#6A00F4] px-5 py-10 text-center text-white sm:px-10 sm:py-12 rounded-[60px]">
            <h2 className="text-2xl font-bold sm:text-4xl lg:text-5xl">
              {content.footer.downloadTitle}
            </h2>

            <p className="mx-auto mt-5 max-w-6xl text-[14px] leading-relaxed sm:mt-5 sm:text-[18px] lg:text-[20px]">
              {content.footer.description}
            </p>
            <div className="mt-5 flex items-center justify-center sm:mt-5">
              <Link
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={content.navigation.downloadLabel}
                className="flex h-9 items-center gap-2 rounded-full bg-white px-3 text-[12px] lg:text-[16px] font-semibold text-black transition hover:bg-[#F1E9FF] sm:px-4"
              >
                <FaApple size={17} aria-hidden="true" className="mb-0.5" />
                <span>{content.navigation.download}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#8A36F6] pb-10 pt-12 sm:pt-16">
        <div className="mycontainer mx-auto flex flex-col items-center px-4 text-center">
          <Link
            href={homePath}
            onClick={handleHomeClick}
            aria-label={content.footer.homeLabel}
            className="mt-3 flex flex-col items-center"
          >
            <Image
              src="/Music-generation-Logo.png"
              alt="SongLume"
              width={70}
              height={70}
              className="h-16 w-16 rounded-[12px] sm:h-[70px] sm:w-[70px]"
            />
            <h3 className="mt-3 text-3xl font-bold text-white sm:text-3xl">
              SongLume
            </h3>
          </Link>

          <nav className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:mt-8 sm:gap-x-10">
            {navLinks.map((link, index) =>
              link.section ? (
                <button
                  key={content.footer.links[index]}
                  type="button"
                  onClick={() =>
                    scrollToSection(link.section, pathname, router)
                  }
                  className="text-base font-semibold text-white transition-colors duration-300 hover:text-purple-700 sm:text-lg"
                >
                  {content.footer.links[index]}
                </button>
              ) : (
                <Link
                  key={content.footer.links[index]}
                  href={link.href}
                  className="text-base font-semibold text-white transition-colors duration-300 hover:text-purple-700 sm:text-lg"
                >
                  {content.footer.links[index]}
                </Link>
              ),
            )}
          </nav>

          <p className="mt-10 max-w-sm text-sm leading-snug text-white sm:mt-8 sm:max-w-md sm:text-base">
            {content.footer.copyrightPrefix}{" "}
            <FaHeart className="inline-block align-text-bottom text-red-500" />{" "}
            {content.footer.copyrightSuffix}
          </p>
        </div>
      </div>
    </footer>
  );
}
