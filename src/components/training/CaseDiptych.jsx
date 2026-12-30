import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

const PEEL_EASE = [0.76, 0, 0.24, 1];
const SETTLE_EASE = [0.16, 1, 0.3, 1];
const DRAW_EASE = [0.22, 1, 0.36, 1];

function useRevealOnce(ref, reduced) {
  const [revealed, setRevealed] = useState(Boolean(reduced));

  useEffect(() => {
    if (reduced || revealed) return;
    const el = ref.current;
    if (!el) return;

    const rafId = window.requestAnimationFrame(() => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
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
      { threshold: 0.25 }
    );
    obs.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
    };
  }, [ref, reduced, revealed]);

  return reduced || revealed;
}

function BaselineDossierPlate({ entry }) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#101014] p-6 text-white sm:p-8">
      <div className="flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
        <span>DAY 01 BASELINE</span>
        <span className="tabular-nums text-[#FF3B4E]">CASE {entry.code}</span>
      </div>

      <div className="my-auto py-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
          STARTING WEIGHT
        </p>
        <p className="mt-2 font-iron text-[clamp(3rem,6.5vw,5.4rem)] uppercase leading-none tabular-nums text-white">
          {entry.startWeight || "DAY 01"}
        </p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF3B4E]">
          {entry.category} · {entry.duration}
        </p>
      </div>

      {entry.milestones?.length > 0 && (
        <dl className="divide-y divide-white/12 border-t border-white/15">
          {entry.milestones.map((m) => (
            <div key={m.label} className="flex items-baseline justify-between gap-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
              <dt className="text-white/55">{m.label}</dt>
              <dd className="tabular-nums text-white/90">{m.weight}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export default function CaseDiptych({ entry, theme = "dark" }) {
  const reduced = Boolean(useReducedMotion());
  const bandRef = useRef(null);
  const stageRef = useRef(null);
  const show = useRevealOnce(bandRef, reduced);

  const [mode, setMode] = useState("wipe");
  const [ariaNow, setAriaNow] = useState(reduced ? 50 : 0);
  const [beforeErr, setBeforeErr] = useState(false);
  const [afterErr, setAfterErr] = useState(false);

  // Zero React setState per pointermove — pure MotionValue + useTransform
  const wipePct = useMotionValue(reduced ? 50 : 0);
  const finishScale = useMotionValue(1);
  const finishClip = useTransform(
    wipePct,
    (v) => `inset(0% ${(100 - v).toFixed(2)}% 0% 0%)`
  );
  const bladeLeft = useTransform(wipePct, (v) => `${v.toFixed(2)}%`);

  const runIdRef = useRef(0);
  const animsRef = useRef([]);
  const timersRef = useRef([]);
  const autoPlayedRef = useRef(false);
  const dragRef = useRef({ active: false, locked: false, startX: 0, startY: 0, rect: null });

  const cancelSweep = useCallback(() => {
    runIdRef.current += 1;
    animsRef.current.forEach((ctrl) => ctrl?.stop?.());
    animsRef.current = [];
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const jumpTo = useCallback(
    (target) => {
      cancelSweep();
      const clamped = Math.max(0, Math.min(100, target));
      if (reduced) {
        wipePct.set(clamped);
        finishScale.set(1);
        setAriaNow(Math.round(clamped));
        return;
      }
      const scaleCtrl = animate(finishScale, 1, { duration: 0.35, ease: SETTLE_EASE });
      const ctrl = animate(wipePct, clamped, {
        duration: 0.55,
        ease: DRAW_EASE,
        onComplete: () => setAriaNow(Math.round(clamped)),
      });
      animsRef.current.push(scaleCtrl, ctrl);
    },
    [cancelSweep, reduced, wipePct, finishScale]
  );

  const runSweep = useCallback(
    (initialDelayMs = 280) => {
      cancelSweep();
      if (reduced) {
        wipePct.set(50);
        finishScale.set(1);
        setAriaNow(50);
        return;
      }

      const id = runIdRef.current;
      wipePct.set(0);
      finishScale.set(1.035);
      setAriaNow(0);

      const t1 = window.setTimeout(() => {
        if (runIdRef.current !== id) return;
        const scaleCtrl = animate(finishScale, 1, { duration: 0.95, ease: SETTLE_EASE });
        const wipeCtrl = animate(wipePct, 100, {
          duration: 0.95,
          ease: PEEL_EASE,
          onComplete: () => {
            if (runIdRef.current !== id) return;
            setAriaNow(100);
            const t2 = window.setTimeout(() => {
              if (runIdRef.current !== id) return;
              const settleCtrl = animate(wipePct, 50, {
                duration: 0.65,
                ease: DRAW_EASE,
                onComplete: () => {
                  if (runIdRef.current === id) setAriaNow(50);
                },
              });
              animsRef.current.push(settleCtrl);
            }, 280);
            timersRef.current.push(t2);
          },
        });
        animsRef.current.push(scaleCtrl, wipeCtrl);
      }, initialDelayMs);

      timersRef.current.push(t1);
    },
    [cancelSweep, reduced, wipePct, finishScale]
  );

  // Trigger one-shot entrance transformation sweep once visible
  useEffect(() => {
    if (!show || reduced || mode !== "wipe" || autoPlayedRef.current) return;
    autoPlayedRef.current = true;
    const rafId = window.requestAnimationFrame(() => runSweep(1020));
    return () => window.cancelAnimationFrame(rafId);
  }, [show, reduced, mode, runSweep]);

  // Cleanup any active animation/timers on unmount
  useEffect(() => () => cancelSweep(), [cancelSweep]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect?.width) return;
    cancelSweep();
    dragRef.current = {
      active: true,
      locked: false,
      startX: e.clientX,
      startY: e.clientY,
      rect,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag.active || !drag.rect) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.locked) {
      if (Math.abs(dy) > 4 && Math.abs(dy) > Math.abs(dx)) {
        drag.active = false;
        return;
      }
      if (Math.abs(dx) > 4 && Math.abs(dx) >= Math.abs(dy)) {
        drag.locked = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore capture failures on synthetic events
        }
      } else {
        return;
      }
    }

    const next = Math.max(0, Math.min(100, ((e.clientX - drag.rect.left) / drag.rect.width) * 100));
    wipePct.set(next);
  };

  const handlePointerEnd = (e) => {
    const drag = dragRef.current;
    if (drag.locked) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release failures
      }
      setAriaNow(Math.round(wipePct.get()));
    }
    dragRef.current = { active: false, locked: false, startX: 0, startY: 0, rect: null };
  };

  const handleKeyDown = (e) => {
    const step = e.shiftKey ? 15 : 5;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      jumpTo(wipePct.get() - step);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      jumpTo(wipePct.get() + step);
    } else if (e.key === "Home") {
      e.preventDefault();
      jumpTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      jumpTo(100);
    }
  };

  const handleModeSwitch = (nextMode) => {
    if (nextMode === mode) return;
    cancelSweep();
    setMode(nextMode);
  };

  const isDark = theme === "dark";
  const accent = isDark ? "text-[#FF3B4E]" : "text-[#D31027]";
  const accentBorder = isDark ? "border-[#FF3B4E]" : "border-[#D31027]";
  const muted = isDark ? "text-white/55" : "text-[#0D0D0D]/55";
  const borderTone = isDark ? "border-white/15" : "border-[#0D0D0D]/15";
  const sepColor = isDark ? "text-white/25" : "text-[#0D0D0D]/25";
  const veilBg = isDark ? "bg-[#08080A]" : "bg-white";
  const metaParts = [entry.category, entry.duration, entry.delta].filter(Boolean);

  const startMedia = entry.beforeImage && !beforeErr ? (
    <img
      src={entry.beforeImage}
      alt={`${entry.name} start baseline`}
      loading="lazy"
      decoding="async"
      onError={() => setBeforeErr(true)}
      style={{ objectPosition: entry.beforePos || "50% 10%" }}
      className="h-full w-full object-cover grayscale contrast-[1.06] brightness-[0.88]"
    />
  ) : (
    <BaselineDossierPlate entry={entry} />
  );

  const finishMedia = (isWipe) =>
    entry.afterImage && !afterErr ? (
      <img
        src={entry.afterImage}
        alt={`${entry.name} finished result`}
        loading="lazy"
        decoding="async"
        onError={() => setAfterErr(true)}
        style={{ objectPosition: entry.afterPos || entry.imgPos || "50% 10%" }}
        className={
          isWipe
            ? "h-full w-full object-cover grayscale contrast-[1.15] transition-[filter] duration-500 hover:grayscale-0"
            : "h-full w-full object-cover grayscale contrast-[1.15] transition-[filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:contrast-[1.05]"
        }
      />
    ) : (
      <div className="flex h-full w-full items-center justify-center bg-[#0D0D0D] font-iron text-7xl text-white">
        {entry.code}
      </div>
    );

  return (
    <article
      ref={bandRef}
      aria-label={`Case ${entry.code}: ${entry.name}`}
      className={`group w-full overflow-x-clip border-t py-14 sm:py-18 lg:py-22 ${
        isDark ? "border-white/12 bg-[#08080A] text-white" : "border-[#0D0D0D]/12 bg-white text-[#0D0D0D]"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-14">
        {/* Case Header Bar + Compact Hairline Mode Toggle */}
        <motion.div
          initial={reduced ? false : { opacity: 0.35, y: 8 }}
          animate={{ opacity: show ? 1 : 0.35, y: show ? 0 : 8 }}
          transition={{ duration: 0.5, ease: SETTLE_EASE }}
          className={`flex flex-wrap items-end justify-between gap-4 border-b pb-4 will-change-transform ${borderTone}`}
        >
          <div>
            <p className={`font-mono text-[11px] font-bold uppercase tabular-nums tracking-[0.22em] ${accent}`}>
              CASE {entry.code}
            </p>
            <h2 className="mt-1 font-iron text-[clamp(2rem,4.4vw,3.8rem)] uppercase leading-[0.88] tracking-[-0.02em]">
              {entry.name}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] sm:text-[11px] ${muted}`}>
              {metaParts.length > 0 ? (
                metaParts.map((part, idx) => (
                  <span key={part} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true" className={sepColor}>/</span>}
                    <span className={idx === metaParts.length - 1 ? `font-bold tabular-nums ${accent}` : ""}>
                      {part}
                    </span>
                  </span>
                ))
              ) : (
                <span>VERIFIED RECORD</span>
              )}
            </div>

            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px]">
              <button
                type="button"
                onClick={() => handleModeSwitch("wipe")}
                className={`cursor-pointer border-b-2 pb-0.5 transition-colors ${
                  mode === "wipe"
                    ? `${accentBorder} font-bold ${accent}`
                    : `border-transparent ${muted} hover:opacity-100`
                }`}
              >
                WIPE
              </button>
              <span aria-hidden="true" className={sepColor}>|</span>
              <button
                type="button"
                onClick={() => handleModeSwitch("side")}
                className={`cursor-pointer border-b-2 pb-0.5 transition-colors ${
                  mode === "side"
                    ? `${accentBorder} font-bold ${accent}`
                    : `border-transparent ${muted} hover:opacity-100`
                }`}
              >
                SIDE BY SIDE
              </button>
            </div>
          </div>
        </motion.div>

        {/* Animated Stage: WIPE (default) <-> SIDE BY SIDE */}
        <AnimatePresence mode="wait" initial={false}>
          {mode === "wipe" ? (
            <motion.div
              key="wipe"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.26, ease: "easeOut" }}
              className="mt-6 sm:mt-8"
            >
              <div
                ref={stageRef}
                role="slider"
                tabIndex={0}
                aria-label={`${entry.name} before and after comparison`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={ariaNow}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
                onKeyDown={handleKeyDown}
                className={`relative mx-auto aspect-[4/5] max-h-[620px] w-full max-w-[680px] cursor-ew-resize overflow-hidden border-y-[2px] bg-[#0D0D0D] select-none touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D31027] ${
                  isDark ? "border-white/15" : "border-[#0D0D0D]/15"
                }`}
              >
                {/* Base Layer — START */}
                <div className="pointer-events-none absolute inset-0">{startMedia}</div>

                {/* Top Layer — FINISH (horizontal full-height wipe, never slices heads) */}
                <motion.div
                  style={{ clipPath: finishClip }}
                  className="absolute inset-0 will-change-[clip-path]"
                >
                  <motion.div
                    style={{ scale: finishScale }}
                    className="h-full w-full will-change-transform"
                  >
                    {finishMedia(true)}
                  </motion.div>
                </motion.div>

                {/* Razor #D31027 Shutter Blade + Minimal Geometric Handle (GPU translateX) */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: bladeLeft }}
                  className="pointer-events-none absolute inset-0 z-20 will-change-transform"
                >
                  <div className="relative h-full w-[2px] -translate-x-1/2 bg-[#D31027]">
                    <span className="absolute top-1/2 left-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[3px] bg-[#D31027]">
                      <span className="h-2.5 w-[1.5px] bg-white" />
                      <span className="h-2.5 w-[1.5px] bg-white" />
                    </span>
                  </div>
                </motion.div>

                {/* Bottom Corner Stamps Matched to Each Half (upper 85% 100% text-free) */}
                <span className="pointer-events-none absolute bottom-3 left-3 z-20 bg-[#08080A]/75 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/90">
                  FINISH
                </span>
                <span className="pointer-events-none absolute right-3 bottom-3 z-20 bg-[#08080A]/75 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/90">
                  START
                </span>

                {/* One-Shot Surface-Matched Matte Veil Peel */}
                {!reduced && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleY: 1 }}
                    animate={{ scaleY: show ? 0 : 1 }}
                    transition={{ duration: 0.7, ease: PEEL_EASE }}
                    className={`pointer-events-none absolute inset-0 z-30 origin-bottom will-change-transform ${veilBg}`}
                  />
                )}
              </div>

              {/* Tiny Inline Hairline Control Strip */}
              <div
                className={`mx-auto mt-3 flex max-w-[680px] flex-wrap items-center justify-between gap-3 border-b pb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px] ${borderTone}`}
              >
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => jumpTo(0)} className={`cursor-pointer transition-colors hover:opacity-100 ${muted}`}>
                    START
                  </button>
                  <span aria-hidden="true" className={sepColor}>·</span>
                  <button type="button" onClick={() => jumpTo(50)} className={`cursor-pointer transition-colors hover:opacity-100 ${muted}`}>
                    SPLIT
                  </button>
                  <span aria-hidden="true" className={sepColor}>·</span>
                  <button type="button" onClick={() => jumpTo(100)} className={`cursor-pointer font-bold transition-opacity hover:opacity-80 ${accent}`}>
                    FINISH
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => runSweep(200)}
                  className={`cursor-pointer font-bold transition-opacity hover:opacity-80 ${isDark ? "text-white/80" : "text-[#0D0D0D]/80"}`}
                >
                  REPLAY
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="side"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.26, ease: "easeOut" }}
              className="mt-6 grid grid-cols-1 items-stretch sm:mt-8 md:grid-cols-[1fr_2px_1fr]"
            >
              <div>
                <div className="relative aspect-[4/5] max-h-[600px] w-full overflow-hidden bg-[#0D0D0D] sm:aspect-[3/4] md:aspect-[4/5]">
                  {startMedia}
                </div>
                <div className={`flex items-center justify-between border-b pt-2.5 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px] ${borderTone} ${muted}`}>
                  <span>START</span>
                  <span className="tabular-nums">{entry.startWeight || "DAY 01"}</span>
                </div>
              </div>

              <div className="my-4 flex md:my-0 md:flex-col">
                <span aria-hidden="true" className="block h-[2px] w-full bg-[#D31027] md:hidden" />
                <span aria-hidden="true" className="hidden h-full w-[2px] bg-[#D31027] md:block" />
              </div>

              <div>
                <div className="relative aspect-[4/5] max-h-[600px] w-full overflow-hidden bg-[#0D0D0D] sm:aspect-[3/4] md:aspect-[4/5]">
                  {finishMedia(false)}
                </div>
                <div className={`flex items-center justify-between border-b pt-2.5 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px] ${borderTone}`}>
                  <span className={`font-bold ${accent}`}>FINISH</span>
                  <span className={`tabular-nums ${muted}`}>{entry.endWeight || "FINAL"}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Verified Note (rendered strictly if dataset provides it) */}
        {entry.note && (
          <p className={`mt-5 max-w-[54ch] font-flow text-lg leading-[1.35] sm:text-xl ${isDark ? "text-white/75" : "text-[#0D0D0D]/75"}`}>
            {entry.note}
          </p>
        )}
      </div>
    </article>
  );
}
