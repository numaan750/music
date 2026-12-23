import {
  LuDisc3,
  LuFileAudio,
  LuSlidersHorizontal,
  LuTextCursorInput,
} from "react-icons/lu";
import { RiVoiceAiLine, RiVoiceprintLine } from "react-icons/ri";

const features = [
  {
    title: "AI Song Generator",
    description:
      "Turn your creative ideas into unique songs with AI-powered music generation. Simply share your concept and bring your music to life.",
    Icon: RiVoiceprintLine,
  },
  {
    title: "Song Description",
    description:
      "Write a description of the music you imagine, from its style to its sound, and let AI turn your creative vision into reality.",
    Icon: LuTextCursorInput,
  },
  {
    title: "Custom Mood",
    description:
      "Choose the mood and feeling you want in your music, then create unique tracks that perfectly match your emotions and style.",
    Icon: LuSlidersHorizontal,
  },
  {
    title: "AI Cover Music",
    description:
      "Upload your existing audio and give it a fresh sound with AI-generated covers. Explore new versions of your favorite music.",
    Icon: LuDisc3,
  },
  {
    title: "Extend Music",
    description:
      "Continue your existing tracks with new AI-generated sections. Add more length and creativity while keeping your music flowing naturally.",
    Icon: RiVoiceAiLine,
  },
  {
    title: "Audio Upload",
    description:
      "Bring your own audio into SongLume and explore new creative possibilities. Upload your tracks and use AI tools to transform your ideas.",
    Icon: LuFileAudio,
  },
];

export default function Templates() {
  return (
    <section
      id="templates"
      className={`w-full py-10 text-white sm:py-14 lg:py-[72px]`}
    >
      <div className="mycontainer">
        <div className="mx-auto">
          <div className="text-center">
            <h2 className="text-[26px] font-bold leading-tight sm:text-[34px] lg:text-[42px]">
              Remix Covers And Extend Tracks
            </h2>
            <p className="mt-2 text-[16px] leading-normal sm:text-[18px] lg:mt-3 lg:text-[20px]">
              Upload audio files, remake styles, and lengthen melodies
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:mt-[60px] sm:gap-6 lg:grid-cols-3">
            {features.map(({ title, description, Icon }) => (
              <li
                key={title}
                className="rounded-[22px] bg-[#1E1E1E] p-5 xl:p-6"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF3D81] sm:h-20 sm:w-20">
                  <Icon
                    aria-hidden="true"
                    className="h-9 w-9 sm:h-12 sm:w-12"
                  />
                </div>
                <h3 className="mt-5 text-[18px] font-semibold leading-8 xl:text-[20px]">
                  {title}
                </h3>
                <p className="mt-3 text-[14px] leading-6 xl:text-[16px]">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
