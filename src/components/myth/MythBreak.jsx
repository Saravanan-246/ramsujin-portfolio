import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ATHLETE, MYTH_COPY } from "../../data/athlete";
import MythLayers from "./MythLayers";

gsap.registerPlugin(ScrollTrigger);

const SETTLE_EASE = [0.16, 1, 0.3, 1];
const DRAW_EASE = [0.22, 1, 0.36, 1];

// One-shot IntersectionObserver reveal (fires via rAF when already in viewport)
function useRevealOnce(ref, reduced) {
  const [revealed, setRevealed] = useState(Boolean(reduced));

  useEffect(() => {
    if (reduced || revealed) return;
    const el = ref.current;
    if (!el) return;

    const rafId = window.requestAnimationFrame(() => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
        setRevealed(true);
      }
    });

    if (typeof IntersectionObserver === "undefined") {
      return () => window.cancelAnimationFrame(rafId);
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
    };
  }, [ref, reduced, revealed]);

  return reduced || revealed;
}

export default function MythBreak() {
  const sectionRef = useRef(null), stageRef = useRef(null), ironRef = useRef(null);
  const revealRef = useRef(null), bgRef = useRef(null), serifRef = useRef(null);
  const fgRef = useRef(null), fgVeilRef = useRef(null), fgImgRef = useRef(null);
  const progressRef = useRef(null), credsRef = useRef(null);
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
  );
  const credsShown = useRevealOnce(credsRef, reduced);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced || !stageRef.current || !revealRef.current) return;
    const ctx = gsap.context(() => {
      gsap.set(revealRef.current, { clipPath: "circle(0% at 50% 50%)" });
      gsap.set(bgRef.current, { yPercent: -5, scale: 1.08 });
      gsap.set(serifRef.current, { yPercent: 10, opacity: 0.35 });
      gsap.set(fgRef.current, { yPercent: 12, scale: 0.98 });
      gsap.set(fgVeilRef.current, { scaleY: 1, transformOrigin: "bottom center" });
      gsap.set(fgImgRef.current, { scale: 1.06 });
      gsap.set(progressRef.current, { scaleX: 0 });
      // Direct 1:1 scrub locked to Lenis (zero rubbery scrub lag)
      gsap.timeline({
        scrollTrigger: { trigger: stageRef.current, start: "top top", end: "+=160%", pin: true, scrub: true, anticipatePin: 1, invalidateOnRefresh: true },
      })
        .to(ironRef.current, { opacity: 0.15, duration: 0.55, ease: "none" }, 0)
        .to(revealRef.current, { clipPath: "circle(150% at 50% 50%)", duration: 0.72, ease: "power2.inOut" }, 0.05)
        .to(bgRef.current, { yPercent: 5, scale: 1, duration: 1, ease: "none" }, 0)
        .to(serifRef.current, { yPercent: -10, opacity: 1, duration: 1, ease: "none" }, 0)
        .to(fgRef.current, { yPercent: -8, scale: 1, duration: 1, ease: "none" }, 0)
        .to(fgVeilRef.current, { scaleY: 0, duration: 0.46, ease: "power3.inOut" }, 0.12)
        .to(fgImgRef.current, { scale: 1, duration: 0.72, ease: "power2.out" }, 0.12)
        .to(progressRef.current, { scaleX: 1, duration: 1, ease: "none" }, 0);
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="myth" ref={sectionRef} className="w-full bg-white">
      {reduced ? (
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-24 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border-2 border-[#D31027] bg-white p-8 sm:p-12 flex flex-col justify-between">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#D31027]">{MYTH_COPY.index}</span>
            <h2 className="my-8 font-iron text-[clamp(3.2rem,7vw,6rem)] uppercase leading-[0.86] text-[#111111]">
              {MYTH_COPY.ironLines[0]}<br /><span className="text-[#D31027]">{MYTH_COPY.ironLines[1]}.</span>
            </h2>
          </div>
          <div className="bg-[#D31027] p-8 sm:p-12 text-white flex flex-col justify-between">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em]">{MYTH_COPY.flowSub}</span>
            <p className="my-6 font-flow italic uppercase text-[clamp(3rem,6.5vw,5.4rem)] leading-none tracking-[0.06em]">{MYTH_COPY.flowWord}</p>
            <p className="font-mono text-xs leading-relaxed text-white/95">{MYTH_COPY.caption}</p>
          </div>
        </div>
      ) : (
        <div ref={stageRef} className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-white">
          <div className="absolute inset-0 z-0 flex flex-col items-center justify-center px-4 text-center editorial-hairline-grid">
            <div ref={ironRef} className="flex flex-col items-center will-change-opacity">
              <motion.span
                initial={{ opacity: 0.35, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: SETTLE_EASE }}
                className="mb-5 bg-[#D31027] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-white"
              >
                {MYTH_COPY.index}
              </motion.span>
              <h2 className="font-iron text-[clamp(4rem,15vw,13.5rem)] uppercase leading-[0.84] tracking-[-0.02em] text-[#111111] select-none">
                <span className="block overflow-hidden pt-1 pb-1">
                  <motion.span
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.78, ease: SETTLE_EASE }}
                    className="block will-change-transform"
                  >
                    {MYTH_COPY.ironLines[0]}
                  </motion.span>
                </span>
                <span className="block overflow-hidden pt-1 pb-1">
                  <motion.span
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.78, delay: 0.07, ease: SETTLE_EASE }}
                    className="block text-[#D31027] will-change-transform"
                  >
                    {MYTH_COPY.ironLines[1]}.
                  </motion.span>
                </span>
              </h2>
              <div className="mt-7 flex items-center gap-4">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.72, ease: DRAW_EASE }}
                  className="h-[2px] w-12 origin-right bg-[#D31027] will-change-transform sm:w-20"
                />
                <motion.span
                  initial={{ opacity: 0.35, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: SETTLE_EASE }}
                  className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#111111]"
                >
                  {MYTH_COPY.ironSub}
                </motion.span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.72, ease: DRAW_EASE }}
                  className="h-[2px] w-12 origin-left bg-[#D31027] will-change-transform sm:w-20"
                />
              </div>
            </div>
          </div>
          <MythLayers revealRef={revealRef} bgRef={bgRef} serifRef={serifRef} fgRef={fgRef} fgVeilRef={fgVeilRef} fgImgRef={fgImgRef} progressRef={progressRef} />
        </div>
      )}

      {/* Bold Red Credentials Band */}
      <div ref={credsRef} className="w-full bg-[#F7F5F2] border-t-2 border-[#D31027]">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-14 sm:py-16 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <motion.p
              initial={reduced ? false : { opacity: 0.35, y: 12 }}
              animate={{ opacity: credsShown ? 1 : 0.35, y: credsShown ? 0 : 12 }}
              transition={{ duration: 0.55, ease: SETTLE_EASE }}
              className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#D31027]"
            >
              CREDENTIALS &amp; DISCIPLINES
            </motion.p>
            <motion.p
              initial={reduced ? false : { opacity: 0.35, y: 12 }}
              animate={{ opacity: credsShown ? 1 : 0.35, y: credsShown ? 0 : 12 }}
              transition={{ duration: 0.55, delay: 0.06, ease: SETTLE_EASE }}
              className="mt-3 font-flow italic text-2xl sm:text-3xl leading-[1.3] text-[#111111]"
            >
              {ATHLETE.hook}
            </motion.p>
          </div>
          <div className="relative grid grid-cols-1 sm:grid-cols-2">
            <motion.span
              aria-hidden="true"
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: credsShown ? 1 : 0 }}
              transition={{ duration: 0.72, ease: DRAW_EASE }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-[#D31027] will-change-transform"
            />
            {ATHLETE.credentials.map((cred, i) => (
              <motion.div
                key={cred}
                initial={reduced ? false : { opacity: 0.35, y: 12 }}
                animate={{ opacity: credsShown ? 1 : 0.35, y: credsShown ? 0 : 12 }}
                transition={{ duration: 0.55, delay: i * 0.05, ease: SETTLE_EASE }}
                className={`flex items-center gap-4 border-b border-[#D31027]/25 py-4 ${i % 2 === 0 ? "sm:pr-6 sm:border-r" : "sm:pl-6"} ${i === ATHLETE.credentials.length - 1 ? "sm:col-span-2 sm:border-r-0 sm:pl-0" : ""}`}
              >
                <span className="bg-[#D31027] px-2 py-0.5 font-mono text-[10px] font-bold text-white">0{i + 1}</span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111]">{cred}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
