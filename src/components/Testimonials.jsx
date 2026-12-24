import { FaStar, FaUserCircle } from "react-icons/fa";
import styles from "./Testimonials.module.css";

export default function Testimonials({ content }) {
  return (
    <section
      id="testimonials"
      className="w-full py-10 text-white sm:py-14 lg:py-[72px]"
    >
      <div className="mycontainer">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[26px] font-bold leading-tight sm:text-[34px] lg:text-[42px]">
            {content.title}
          </h2>
          <p className="mt-2 text-[16px] leading-normal sm:text-[18px] lg:mt-3 lg:text-[20px]">
            {content.subtitle}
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
                {content.items.map((item) => (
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
                        aria-label={content.starLabel}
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
                        {item.quote}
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
