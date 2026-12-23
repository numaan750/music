"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaApple } from "react-icons/fa";
import { APP_STORE_URL } from "@/lib/links";
import { scrollToSection } from "@/lib/scrollToSection";
import { FaHeart } from "react-icons/fa6";

const navLinks = [
  { label: "Home", section: "home" },
  { label: "Blog", href: "/blog" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Contact Us", section: "contact" },
];

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const handleHomeClick = (event) => {
    if (pathname !== "/") {
      return;
    }

    event.preventDefault();
    scrollToSection("home", pathname, router);
  };

  return (
    <footer className="w-full">
      {/* Download App */}
      <div className="bg-gradient-to-b from from-50% to-[#8A36F6] to-50%">
        <div className="mycontainer">
          <div className="mx-auto max-w-full bg-[#6A00F4] px-5 py-10 text-center text-white sm:px-10 sm:py-12 rounded-[60px]">
            <h2 className="text-2xl font-bold sm:text-4xl lg:text-5xl">
              Download SongLume App
            </h2>

            <p className="mx-auto mt-5 max-w-6xl text-[14px] leading-relaxed sm:mt-5 sm:text-[18px] lg:text-[20px]">
              Create songs, covers, and beats anytime, anywhere with our smart
              mobile app. All your music tools in one powerful mobile app.{" "}
            </p>
            <div className="mt-5 flex items-center justify-center sm:mt-5">
              <Link
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download SongLume App"
                className="flex h-9 items-center gap-2 rounded-full bg-white px-3 text-[12px] lg:text-[16px] font-semibold text-black transition hover:bg-[#F1E9FF] sm:px-4"
              >
                <FaApple size={17} aria-hidden="true" className="mb-0.5" />
                <span>Download App</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#8A36F6] pb-10 pt-12 sm:pt-16">
        <div className="mycontainer mx-auto flex flex-col items-center px-4 text-center">
          <Link
            href="/"
            onClick={handleHomeClick}
            aria-label="SongLume home"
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
            {navLinks.map((link) =>
              link.section ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={() =>
                    scrollToSection(link.section, pathname, router)
                  }
                  className="text-base font-semibold text-white transition-colors duration-300 hover:text-purple-700 sm:text-lg"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-base font-semibold text-white transition-colors duration-300 hover:text-purple-700 sm:text-lg"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <p className="mt-10 max-w-sm text-sm leading-snug text-white sm:mt-8 sm:max-w-md sm:text-base">
            © 2026 SongLume. Built with{" "}
            <FaHeart className="inline-block align-text-bottom text-red-500" />{" "}
            by Devsrank Pvt. Ltd. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
