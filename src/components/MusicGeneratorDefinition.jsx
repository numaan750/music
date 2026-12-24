import {
  LuArrowDownRight,
  LuAudioLines,
  LuFileText,
  LuMessageSquare,
} from "react-icons/lu";
import SectionLink from "./SectionLink";

const startingPointIcons = [LuMessageSquare, LuFileText, LuAudioLines];

export default function MusicGeneratorDefinition({ content }) {
  return (
    <section
      aria-labelledby="music-generator-definition"
      className="w-full py-8 text-white sm:py-12 lg:py-16"
    >
      <div className="mycontainer">
        <div className="grid gap-7 rounded-[28px] border border-[#B77AFF]/25 bg-[#151019] bg-[radial-gradient(ellipse_at_top_left,#33204B_0%,transparent_65%)] p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-12 lg:p-12 xl:gap-16">
          <div className="min-w-0">
            <h2
              id="music-generator-definition"
              className="max-w-[17ch] text-balance text-[clamp(1.75rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-tight"
            >
              {content.title}
            </h2>
            <p className="mt-4 max-w-full text-sm leading-relaxed text-[#DED3E8] sm:mt-5 sm:text-base lg:text-lg">
              {content.description}
            </p>
            <SectionLink
              id="features"
              targetPath="/"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-[#E0C5FF] underline decoration-[#B77AFF]/60 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D5B2FF] sm:mt-6 sm:text-base"
            >
              {content.link}
              <LuArrowDownRight aria-hidden="true" className="size-4 shrink-0" />
            </SectionLink>
          </div>

          <ul
            aria-label={content.listLabel}
            className="min-w-0 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0D0B12]/65 px-3 sm:px-5"
          >
            {content.items.map(({ title, description }, index) => {
              const Icon = startingPointIcons[index];
              return (
              <li key={title} className="flex items-start gap-3 py-4 sm:gap-4 sm:py-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#B77AFF]/25 bg-[#B77AFF]/10 text-[#D5B2FF] sm:size-11">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold sm:text-base">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#D0C5DC]">
                    {description}
                  </p>
                </div>
              </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
