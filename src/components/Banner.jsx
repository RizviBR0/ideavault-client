"use client";

import { useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

import slider1 from "../assets/slider1.png";
import slider2 from "../assets/slider2.png";
import slider3 from "../assets/slider3.png";
import Link from "next/link";
import plane from "@/assets/paper_plane.png";
import star from "@/assets/star.png";
import Image from "next/image";

// Continue the strokes that reach the edges of the original PNG canvases.
function SceneEdges({ slide }) {
  if (slide.id === 3) return null;
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
      viewBox={`0 0 ${slide.image.width} ${slide.image.height}`}
      fill="none"
      strokeLinecap="round"
      strokeWidth="6"
    >
      {slide.id === 1 ? (
        <>
          <g stroke="#193ad4">
            <path d="M3 912 C-54 940 -26 1014 -13 986 C5 948 -136 968 -108 1081 C-169 1066 -228 1127 -196 1161 Q-153 1205 -75 1172 Q-44 1203 3 1179" />
            <path d="M3068 617 C3120 643 3110 696 3095 675 C3077 652 3199 642 3185 775 C3296 745 3333 878 3182 858 Q3130 889 3068 868" />
          </g>
          <path
            fill="#39cd79"
            d="M-231 2048 Q-200 2017 -129 2019 Q-149 1969 -79 1987 Q-71 1934 6 1949 L3067 1936 Q3150 1928 3145 1986 Q3201 1951 3216 2017 Q3280 2010 3300 2048Z"
          />
          <path
            stroke="#253832"
            d="M-231 2048 Q-200 2017 -129 2019 Q-149 1969 -79 1987 Q-71 1934 2 1949 M3070 1936 Q3150 1928 3145 1986 Q3201 1951 3216 2017 Q3280 2010 3300 2048"
          />
        </>
      ) : (
        <>
          <path
            stroke="#1117a2"
            d="M3 635 Q-75 658 -62 775 C-151 721 -193 821 -165 851 C-257 854 -239 936 -121 921 Q-66 959 3 934"
          />
          <path
            stroke="#e68c2d"
            strokeDasharray="38 23"
            d="M3065 763 Q3132 799 3179 741"
          />
        </>
      )}
    </svg>
  );
}

const slides = [
  {
    id: 1,
    heading: "Share your ideas.\nGet feedback.",
    description:
      "Post a rough idea, ask for feedback, or help someone else think through theirs.",
    cta: "Share an idea",
    image: slider1,
    gradient:
      "linear-gradient(180deg, #c9e7f4 0%, #dbeefe 25%, #eef6ff 55%, #f8fbff 80%, #ffffff 100%)",
    darkGradient:
      "linear-gradient(180deg, #0d2438 0%, #0f1c2b 25%, #0f1521 55%, #0f111d 80%, var(--bg-primary) 100%)",
  },
  {
    id: 2,
    heading: "Turn Ideas\nInto Reality",
    description:
      "Describe the problem you want to solve and ask the community what they’d try first.",
    cta: "Share an idea",
    image: slider2,
    gradient:
      "linear-gradient(180deg, #ddd0f5 0%, #e8def8 25%, #f1ecfb 55%, #f9f7fd 80%, #ffffff 100%)",
    darkGradient:
      "linear-gradient(180deg, #231835 0%, #1c152a 25%, #15111e 55%, #100f1c 80%, var(--bg-primary) 100%)",
  },
  {
    id: 3,
    heading: "Build Together,\nGrow Together",
    description:
      "Find founders working on problems you care about and join the discussion.",
    cta: "Join Community",
    image: slider3,
    gradient:
      "linear-gradient(180deg, #f8d9b0 0%, #fde8d0 25%, #fef1e3 55%, #fff9f2 80%, #ffffff 100%)",
    darkGradient:
      "linear-gradient(180deg, #3a210d 0%, #2a190f 25%, #1c1311 55%, #120e18 80%, var(--bg-primary) 100%)",
  },
];

export default function Banner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { theme } = useTheme();

  const activeSlide = slides[activeIndex];

  return (
    <section
      aria-label="IdeaVault highlights"
      style={{
        background:
          theme === "dark" ? activeSlide.darkGradient : activeSlide.gradient,
      }}
      className="text-center overflow-hidden pt-32 md:pt-28"
    >
      <div className="relative mx-auto max-w-3xl px-4 z-10">
        <Image
          src={plane}
          alt=""
          className="absolute hidden lg:block w-28 -left-24 top-12 -rotate-12"
        />
        <Image
          src={star}
          alt=""
          className="absolute hidden lg:block w-20 -right-14 top-24 rotate-12"
        />
        <h1 className="whitespace-pre-line text-[clamp(2.15rem,8.8vw,4.5rem)]">
          {activeSlide.heading}
        </h1>
        <p className="mx-auto max-w-lg mt-4 md:text-lg">
          {activeSlide.description}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-4 mt-5">
          <Link
            href={["/add-idea", "/add-idea", "/signup"][activeIndex]}
            className="ink-button"
          >
            {activeSlide.cta} →
          </Link>
          {activeIndex === 0 && (
            <Link className="font-bold hover:underline" href="/ideas">
              Explore ideas
            </Link>
          )}
        </div>
        <div className="flex justify-center mt-4">
          {slides.map((item, i) => (
            <button
              key={item.id}
              aria-label={item.heading}
              aria-pressed={activeIndex === i}
              onClick={() => setActiveIndex(i)}
              className="cursor-pointer px-1 py-3"
            >
              <span
                className={
                  activeIndex === i
                    ? "block rounded-full bg-current w-7 h-2"
                    : "block rounded-full bg-current opacity-35 size-2"
                }
              />
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto w-[83%] max-w-[760px] flow-root">
        <div className="relative -mt-[16%]">
          <SceneEdges slide={activeSlide} />
          <Image
            src={activeSlide.image}
            alt=""
            sizes="(max-width:916px) 83vw, 760px"
            loading="eager"
            className="relative w-full pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
}
