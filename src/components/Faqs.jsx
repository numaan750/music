"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiHelpCircle } from "react-icons/fi";

const faqs = [
  {
    question: "What is SongLume?",
    answer:
      "SongLume is an AI music generation tool that turns your ideas, text prompts, and audio clips into songs without complex studio gear.",
  },
  {
    question: "How does AI music generation work?",
    answer:
      "Describe the song you want, including its style, instruments, tempo, and mood. The AI then generates a track based on your description.",
  },
  {
    question: "Do I need any music production experience?",
    answer:
      "No, you don't need any experience. You can start with a simple text prompt and shape your track using mood and style choices.",
  },
  {
    question: "Can I upload my own audio?",
    answer:
      "Yes, you can upload your existing audio and use it to create an AI cover with a fresh sound and new arrangement.",
  },
  {
    question: "Can I extend an existing track?",
    answer:
      "Yes, the Extend Music feature adds new AI-generated sections to your track, making it longer while keeping a natural flow.",
  },
];

export default function Faqs() {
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
            Answers To Common Questions
          </h2>

          <p className="mt-3 text-[16px] leading-normal sm:text-[18px] lg:mt-5 lg:text-[20px]">
            Learn about prompts, audio uploads, moods, and exports
          </p>
        </div>

        {/* Accordion */}
        <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-3 sm:gap-4">
          {faqs.map((item, index) => {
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
                  className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:px-8 sm:py-6 cursor-pointer"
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
