"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

export default function Faqs({ content }) {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full py-12 md:py-16">
      <div className="mycontainer">
        {/* Heading */}
        <div className="flex flex-col items-center text-center text-white">
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {content.title}
          </h2>
        </div>

        {/* Accordion */}
        <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-3 sm:gap-4">
          {content.items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`rounded-2xl border bg-[#1E1E1E] transition-colors duration-300 ${
                  isOpen ? "border-[#1E1E1E]" : "border-[#1E1E1E]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 px-5 py-5 text-start sm:px-8 sm:py-6 cursor-pointer"
                >
                  <span className="text-[18px] sm:text-base lg:text-[20px] font-semibold text-white">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <FiChevronUp className="mt-1 shrink-0 text-[18px] text-white" />
                  ) : (
                    <FiChevronDown className="mt-1 shrink-0 text-[18px] text-white" />
                  )}
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[14px] sm:px-8 sm:pb-6 sm:text-base lg:text-[16px] leading-relaxed text-white">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
