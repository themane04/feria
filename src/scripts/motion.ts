import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Smooth scrolling and the headline reveals, only for visitors who don't ask for reduced motion. Headings marked
 * with `data-reveal` rise line by line out of a mask when they scroll into view; without JavaScript they just show.
 */
const startMotion = (): void => {
  if (globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const lenis = new Lenis({ autoRaf: false });
  lenis.on("scroll", () => {
    ScrollTrigger.update();
  });
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  void document.fonts.ready.then(() => {
    for (const heading of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      SplitText.create(heading, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (split) => {
          gsap.from(split.lines, {
            yPercent: 110,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: heading, start: "top 90%", once: true },
          });
        },
      });
    }
    ScrollTrigger.refresh();
    lenis.resize();
  });
};

startMotion();
