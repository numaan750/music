import { FaStar, FaUserCircle } from "react-icons/fa";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    name: "Elena Carter",
    role: "Content Creator",
    text: "I typed a short song description, picked a chill late-night mood, and had a clean background track ready for my reel in under a minute.",
  },
  {
    name: "Daniel Brooks",
    role: "Songwriter",
    text: "The Cover Music feature let me upload a rough vocal clip and reshape the whole arrangement into a fresh track without opening a DAW",
  },
  {
    name: "Sara Jenkins",
    role: "Podcaster",
    text: "Extend Music saved my podcast intro—I stretched a short beat into a full two-minute theme with smooth transitions and custom energy",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="w-full py-10 text-white sm:py-14 lg:py-[72px]"
    >
      <div className="mycontainer">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[26px] font-bold leading-tight sm:text-[34px] lg:text-[42px]">
            Loved By Creators Around The World
          </h2>
          <p className="mt-2 text-[16px] leading-normal sm:text-[18px] lg:mt-3 lg:text-[20px]">
            See how musicians and creators turn prompts into songs
          </p>
        </div>

        {/* Cards */}
        <div className={`${styles.marquee} mt-8 sm:mt-10 lg:mt-[60px]`}>
          <div className={styles.track}>
            {[0, 1].map((group) => (
              <div
                key={group}
                className={styles.group}
                aria-hidden={group === 1}
              >
                {testimonials.map((item) => (
                  <div
                    key={item.name}
                    className={`${styles.card} flex flex-col items-center pt-[50px]`}
                  >
                    <div className="relative flex w-full flex-1 flex-col items-center rounded-[26px] bg-[#1E1E1E] px-5 pb-6 pt-[74px] text-center sm:px-6">
                      <div className="absolute -top-[40px] left-1/2 flex h-[72px] w-[72px] -translate-x-1/2 items-center justify-center rounded-full bg-white">
                        <FaUserCircle
                          aria-hidden="true"
                          className="h-[70px] w-[70px] text-neutral-400"
                        />
                      </div>

                      <div
                        role="img"
                        aria-label="5 out of 5 stars"
                        className="flex gap-[3px] text-[#FFC300]"
                      >
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className="h-4 w-[18px]" />
                        ))}
                      </div>

                      <h3 className="mt-2.5 text-[16px] font-semibold leading-8 sm:text-[18px]">
                        {item.name}
                      </h3>
                      <span className="text-[16px] leading-9 sm:text-[18px]">
                        {item.role}
                      </span>

                      <p className="mt-3 text-[14px] font-medium leading-6 xl:text-[16px]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
