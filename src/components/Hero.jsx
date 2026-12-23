import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiOutlineDocumentText } from "react-icons/hi";
import { LuCloudUpload } from "react-icons/lu";
import { APP_STORE_URL } from "@/lib/links";
import SectionLink from "@/components/SectionLink";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[calc(100svh-56px)] w-full items-center py-[32px] sm:py-[48px] lg:py-0"
    >
      <div className="mycontainer grid items-center gap-[40px] lg:grid-cols-2 lg:gap-[45px]">
        <div className="flex flex-col items-start gap-[20px] sm:gap-[24px]">
          <div className="flex flex-col gap-[6px]">
            <h1 className="text-[34px] font-bold leading-[1.15] text-white sm:text-[46px] lg:text-[46px] xl:text-[60px]">
              <span className="block">
                <span className="text-[#6B15C6]">Create</span>
                <span> Music Beyond Imagination</span>
              </span>
            </h1>
          </div>
          <p className="max-w-[650px] text-[16px] leading-[1.6] text-white sm:text-[20px]">
            Turn your everyday thoughts, lyrics, and creative sparks into
            full-length original songs in seconds using the power of AI—no
            studio, instruments, or music production experience required.
          </p>

          <div className="flex flex-wrap gap-[12px] lg:max-xl:flex-nowrap lg:max-xl:gap-[8px]">
            <Link
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[48px] items-center gap-[10px] rounded-full bg-[linear-gradient(102deg,#6A00F4_-25%,#FF3D81_40%,#FF6A00_84%,#FFD60A_120%)] px-[24px] text-[15px] font-semibold text-[#EAEAEA] transition hover:opacity-90 sm:text-[16px] lg:max-xl:gap-[6px] lg:max-xl:px-[16px] lg:max-xl:text-[14px]"
            >
              <span>Start Creating Free</span>
            </Link>

            <SectionLink
              id="features"
              targetPath="/"
              className="flex h-[48px] items-center gap-[10px] rounded-full border border-[#FFFFFF] bg-transparent px-[24px] text-[15px] font-semibold text-white  sm:text-[16px] lg:max-xl:gap-[6px] lg:max-xl:px-[16px] lg:max-xl:text-[14px]"
            >
              <span>Explore Features</span>
            </SectionLink>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <Image
            src="/home-images/Create-Music-BeyondImagination.png"
            alt="Create-Music-Beyond-Imagination"
            width={700}
            height={560}
            priority
            sizes="(max-width: 1024px) 90vw, 50vw"
            className="h-auto w-full max-w-[560px] object-contain lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
