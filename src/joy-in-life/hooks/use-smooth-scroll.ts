import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { input, scroller } from "../lib/stage";

/** Lenis digerakkan oleh ticker GSAP supaya scroll dan animasi berjalan di frame yang sama. */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: true });
    scroller.lenis = lenis;
    const onScroll = () => {
      input.scrollVelocity = lenis.velocity;
      ScrollTrigger.update();
    };
    const raf = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", onScroll);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      scroller.lenis = null;
      input.scrollVelocity = 0;
    };
  }, [enabled]);
}
