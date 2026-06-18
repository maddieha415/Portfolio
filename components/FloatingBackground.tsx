"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function FloatingBackground() {
  const reduceMotion = useReducedMotion();
  const prismRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const firstY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const secondY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const thirdY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    let frame = 0;

    const updatePrism = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        frame = 0;

        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight || 1;
        const progress = Math.min(window.scrollY / maxScroll, 1);
        const rotateX = 48 + progress * 34;
        const rotateY = -18 + progress * 92;
        const rotateZ = -8 + progress * 26;
        const translateY = -42 + progress * 118;
        const translateX = -48 + progress * 96;

        prismRef.current?.style.setProperty(
          "--scroll-prism",
          `translate3d(${translateX}px, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`
        );
      });
    };

    updatePrism();
    window.addEventListener("scroll", updatePrism, { passive: true });
    window.addEventListener("resize", updatePrism);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("scroll", updatePrism);
      window.removeEventListener("resize", updatePrism);
    };
  }, [reduceMotion]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ y: reduceMotion ? 0 : firstY }}
        className="absolute left-1/2 top-20 h-[30rem] w-[76rem] -translate-x-1/2 rotate-3 rounded-[80px] bg-blush-100/36 blur-3xl"
      />
      <motion.div
        style={{ y: reduceMotion ? 0 : secondY }}
        className="absolute -left-36 top-[42rem] h-80 w-[32rem] -rotate-6 rounded-[40px] bg-blush-50/75 blur-3xl"
      />
      <motion.div
        style={{ y: reduceMotion ? 0 : thirdY }}
        className="absolute right-1/4 top-[82rem] h-52 w-52 rounded-full border border-white/60 bg-white/35 shadow-premium backdrop-blur-xl"
      />
      <div
        className="absolute left-1/2 top-[3.5rem] h-[34rem] w-[132vw] -translate-x-1/2 opacity-[0.52] sm:h-[40rem] md:w-[112vw] lg:top-[2rem] lg:h-[52rem] lg:w-[92rem]"
        style={{
          perspective: "1800px",
          transformStyle: "preserve-3d"
        }}
      >
        <div
          ref={prismRef}
          className="absolute inset-0 will-change-transform"
          style={{
            transform:
              "var(--scroll-prism, translate3d(-48px, -42px, 0) rotateX(48deg) rotateY(-18deg) rotateZ(-8deg))",
            transformStyle: "preserve-3d"
          }}
        >
          <div
            className="absolute left-[16%] top-[18%] h-[46%] w-[64%] rounded-[92px] border border-white/70 bg-white/28 shadow-premium backdrop-blur-md"
            style={{ transform: "translateZ(64px)" }}
          />
          <div
            className="absolute left-[8%] top-[44%] h-[18%] w-[74%] rounded-[999px] border border-blush-100/70 bg-blush-50/42 shadow-soft backdrop-blur-sm"
            style={{ transform: "rotateZ(-16deg) rotateY(66deg) translateZ(84px)" }}
          />
          <div
            className="absolute left-[34%] top-[8%] h-[74%] w-[18%] rounded-[999px] border border-line/80 bg-white/38"
            style={{ transform: "rotateZ(18deg) rotateX(70deg) translateZ(108px)" }}
          />
          <div
            className="absolute right-[8%] top-[22%] h-[42%] w-[28%] rounded-[70px] border border-white/70 bg-white/22 shadow-soft backdrop-blur-sm"
            style={{ transform: "rotateY(-54deg) rotateZ(12deg) translateZ(128px)" }}
          />
          <div
            className="absolute left-[24%] bottom-[12%] h-[24%] w-[40%] rounded-[60px] border border-blush-100/70 bg-blush-100/24 blur-[1px]"
            style={{ transform: "rotateX(62deg) rotateZ(-8deg) translateZ(96px)" }}
          />
        </div>
      </div>
    </div>
  );
}
