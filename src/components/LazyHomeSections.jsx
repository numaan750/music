"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import {
  getHomeContent,
  getHomeLocaleFromPathname,
} from "@/lib/home-content";

function SectionLoading({ id, minHeight }) {
  const pathname = usePathname();
  const content = getHomeContent(
    getHomeLocaleFromPathname(pathname || "/"),
  );
  const isFaq = id === "faq";
  const label = isFaq ? content.faq.title : content.contact.title;
  const loadingLabel = isFaq
    ? content.loadingFaq
    : content.loadingContact;

  return (
    <section
      id={id}
      aria-busy="true"
      aria-label={label}
      className={"w-full " + minHeight}
    >
      <span className="sr-only">{loadingLabel}</span>
    </section>
  );
}

const Faqs = dynamic(() => import("./Faqs"), {
  loading: () => (
    <SectionLoading
      id="faq"
      minHeight="min-h-[30rem]"
    />
  ),
});

const Contact = dynamic(() => import("./Contact"), {
  loading: () => (
    <SectionLoading
      id="contact"
      minHeight="min-h-[42rem]"
    />
  ),
});

export function LazyFaqs({ content }) {
  return <Faqs content={content} />;
}

export function LazyContact({ content }) {
  return <Contact content={content} />;
}
