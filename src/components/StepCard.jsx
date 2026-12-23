import Image from "next/image";
import { LuAudioLines, LuMeh, LuPencilLine } from "react-icons/lu";

const steps = [
  {
    title: "Prompt & Describe",
    text: "Type lyrics or describe instruments, tempo, and energy in plain text to generate tracks from scratch.",
    Icon: LuPencilLine,
  },
  {
    title: "Custom Moods",
    text: "Shape emotional tone from chill late-night lo-fi to bold upbeat anthems with tailored mood controls.",
    Icon: LuMeh,
  },
  {
    title: "Instant Generation",
    text: "Render full compositions in seconds without complex DAW setups, heavy plugins, or studio delays.",
    Icon: LuAudioLines,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="features"
      className="w-full py-10 text-white sm:py-14 lg:py-[72px]"
    >
      <div className="mycontainer">
        <div className="mx-auto w-full max-w-full">
          <div className="text-center">
            <h2 className="text-[26px] font-bold leading-tight sm:text-[34px] lg:text-[42px]">
              Turn Ideas Into Full Songs
            </h2>
            <p className="mt-2 text-[16px] leading-normal sm:text-[18px] lg:mt-3 lg:text-[20px]">
              Describe vibes, set custom moods, and generate audio fast
            </p>
          </div>

          <div className="mt-8 grid items-center gap-8 sm:mt-10 lg:mt-[60px] lg:grid-cols-2 lg:gap-5 xl:grid-cols-[594px_1fr]">
            <div className="flex justify-center lg:justify-start lg:-translate-x-10 xl:-translate-x-16">
              <Image
                src="/home-images/Turn-Ideas-Into-FullSongs.png"
                alt="Turn-Ideas-Into-Full-Songs"
                width={664}
                height={774}
                sizes="(max-width: 640px) 70vw, 332px"
                className="h-auto w-full max-w-[500px] sm:max-w-[600px]"
              />
            </div>

            <div className="relative py-9 lg:pb-11">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-4 w-1 rounded-full bg-[#1E1E1E] lg:left-0"
              />

              <ol className="flex flex-col gap-5">
                {steps.map(({ title, text, Icon }) => (
                  <li
                    key={title}
                    className="relative flex items-center pl-[56px] lg:pl-[66px]"
                  >
                    <span className="absolute left-0 flex h-9 w-9 items-center justify-center rounded-full bg-[#6A00F4] lg:-left-4">
                      <Icon aria-hidden="true" className="h-[22px] w-[22px]" />
                    </span>

                    <div>
                      <h3 className="text-[19px] font-semibold leading-8 sm:text-[24px]">
                        {title}
                      </h3>
                      <p className="mt-2 max-w-full text-[14px] leading-6 xl:text-[16px]">
                        {text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}