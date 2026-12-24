import Image from "next/image";

export default function MusicCreation({ content }) {
  return (
    <section
      className="w-full bg-[#0D0D0D] py-10 text-white sm:py-14 lg:py-[72px]"
    >
      <div className="mycontainer">
        <div className="text-center">
          <h2 className="text-[26px] font-bold leading-tight sm:text-[34px] lg:text-[42px]">
            {content.title}
          </h2>
          <p className="mt-2 text-[16px] leading-normal sm:text-[18px] lg:mt-3 lg:text-[20px]">
            {content.subtitle}
          </p>
        </div>

        <div className="mt-8 grid items-center gap-6 sm:mt-10 lg:mt-12 lg:grid-cols-[400px_1fr] lg:gap-15">
          <Image
            src="/home-images/Built-To-Simplify-Music-Creation.png"
            alt={content.imageAlt}
            width={600}
            height={600}
            sizes="(max-width: 640px) 90vw, 400px"
            className="mx-auto h-auto w-full max-w-[400px] rounded-[26px]"
          />

          <p
            className={`mx-auto max-w-full text-center text-[14px] leading-7 sm:text-[16px] ${
              content.direction === "rtl" ? "lg:text-right" : "lg:text-left"
            } xl:text-[18px] xl:leading-8`}
          >
            {content.description}
          </p>
        </div>
      </div>
    </section>
  );
}
