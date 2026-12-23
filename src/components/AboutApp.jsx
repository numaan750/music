import Image from "next/image";

const creators = [
  {
    title: "Content Creators",
    text: "Generate royalty-friendly hooks and background loops tailored to short videos and social posts.",
    image: "/home-images/ContentCreators.png",
    alt: "Creator recording a video with a phone and ring light",
  },
  {
    title: "Filmmakers & Podcasters",
    text: "Match scene pacing and episode moods quickly with custom ambient cues and transitions.",
    image: "/home-images/FilmmakersPodcasters.png",
    alt: "Two podcasters talking in a recording studio",
  },
  {
    title: "Songwriters & Beatmakers",
    text: "Test melody extensions, arrangement ideas, & vocal covers whenever creative inspiration strikes.",
    image: "/home-images/SongwritersBeatmakers.png",
    alt: "Songwriter with a guitar writing sheet music",
  },
];

export default function AboutApp() {
  return (
    <section
      id="about"
      className="w-full bg-[#0D0D0D] py-10 text-white sm:py-14 lg:py-[72px]"
    >
      <div className="mycontainer">
        <div className="mx-auto">
          <div className="text-center">
            <h2 className="text-[26px] font-bold leading-tight sm:text-[34px] lg:text-[42px]">
              Built For Everyday Creators
            </h2>
            <p className="mt-3 text-[16px] leading-normal sm:text-[18px] lg:mt-5 lg:text-[20px]">
              Make background tracks for reels, videos, games, and demos
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-[60px] lg:grid-cols-3">
            {creators.map(({ title, text, image, alt }) => (
              <article
                key={title}
                className="relative mx-auto aspect-square w-full max-w-full overflow-hidden rounded-[26px] sm:last:col-span-2 sm:last:max-w-[calc(50%_-_12px)] lg:last:col-span-1 lg:last:max-w-[420px]"
              >
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 384px"
                  className="object-containe"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/80 to-transparent px-4 pb-5 pt-10 xl:px-6 xl:pb-7">
                  <h3 className="text-[19px] font-semibold leading-8 xl:text-[24px]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 xl:text-[16px] xl:leading-6">
                    {text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}