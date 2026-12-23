"use client";

import dynamic from "next/dynamic";

function SectionLoading({ id, label, minHeight }) {
  return (
    <section
      id={id}
      aria-busy="true"
      aria-label={label}
      className={"w-full " + minHeight}
    >
      <span className="sr-only">Loading {label.toLowerCase()}...</span>
    </section>
  );
}

const Templates = dynamic(() => import("./Templates"), {
  loading: () => (
    <SectionLoading
      id="templates"
      label="Music generation features"
      minHeight="min-h-[32rem] sm:min-h-[40rem]"
    />
  ),
});

const Testimonials = dynamic(() => import("./Testimonials"), {
  loading: () => (
    <SectionLoading
      id="testimonials"
      label="Testimonials"
      minHeight="min-h-[24rem]"
    />
  ),
});

const Faqs = dynamic(() => import("./Faqs"), {
  loading: () => (
    <SectionLoading
      id="faq"
      label="Frequently asked questions"
      minHeight="min-h-[30rem]"
    />
  ),
});

const Contact = dynamic(() => import("./Contact"), {
  loading: () => (
    <SectionLoading
      id="contact"
      label="Contact form"
      minHeight="min-h-[42rem]"
    />
  ),
});

export function LazyTemplates() {
  return <Templates />;
}

export function LazyTestimonials() {
  return <Testimonials />;
}

export function LazyFaqs() {
  return <Faqs />;
}

export function LazyContact() {
  return <Contact />;
}
