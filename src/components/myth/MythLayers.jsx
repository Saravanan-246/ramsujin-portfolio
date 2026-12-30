import { useState } from "react";
import { ATHLETE, MYTH_COPY } from "../../data/athlete";
import { MEDIA } from "../../data/media";

export default function MythLayers({ revealRef, bgRef, serifRef, fgRef, fgVeilRef, fgImgRef, progressRef }) {
  const [bgErr, setBgErr] = useState(false);
  const [fgErr, setFgErr] = useState(false);

  return (
    <div
      ref={revealRef}
      className="absolute inset-0 z-10 overflow-hidden bg-[#D31027] will-change-[clip-path]"
      style={{ clipPath: "circle(0% at 50% 50%)" }}
    >
      {/* z-10: Tinted Monochrome Background Plate */}
      <div ref={bgRef} className="absolute inset-[-10%] z-10 will-change-transform">
        {!bgErr ? (
          <img
            src={MEDIA.mythBackground}
            alt="Male athlete mobility background"
            loading="lazy"
            decoding="async"
            onError={() => setBgErr(true)}
            className="h-full w-full object-cover object-center grayscale contrast-[1.2] opacity-25 mix-blend-multiply"
          />
        ) : (
          <div className="h-full w-full bg-[#A80D1F]" />
        )}
      </div>

      {/* z-20: Giant Wide White Serif Word — FLEXIBLE */}
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4">
        <div ref={serifRef} className="flex flex-col items-center text-center will-change-transform">
          <span className="mb-3 bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#D31027]">
            {MYTH_COPY.flowSub}
          </span>
          <p className="font-flow italic uppercase text-[clamp(3.8rem,17.5vw,16rem)] leading-[0.82] tracking-[0.06em] text-white select-none">
            {MYTH_COPY.flowWord}
          </p>
        </div>
      </div>

      {/* z-30: Foreground Cutout Plate */}
      <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-4 pt-16 pb-20">
        <div ref={fgRef} className="w-[min(64vw,240px)] sm:w-[270px] lg:w-[310px] will-change-transform">
          <div className="relative aspect-[3/4] w-full overflow-hidden border-2 border-white bg-[#111111]">
            <div ref={fgImgRef} className="h-full w-full will-change-transform">
              {!fgErr ? (
                <img
                  src={MEDIA.mythForeground}
                  alt="Male athlete mobility pose"
                  loading="lazy"
                  decoding="async"
                  onError={() => setFgErr(true)}
                  className="h-full w-full object-cover object-top grayscale contrast-[1.22]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-center text-white font-flow italic text-2xl">
                  Swap mythForeground
                </div>
              )}
            </div>
            {/* Top-down surface-matched darkroom matte peel (reveals head & shoulders first) */}
            <div
              ref={fgVeilRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 origin-bottom bg-[#D31027] will-change-transform"
            />
            <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between bg-white px-3 py-2 text-[#D31027] font-mono text-[9px] font-bold uppercase tracking-[0.2em]">
              <span>WORLD YOGA GOLD</span>
              <span className="h-1.5 w-1.5 bg-[#D31027]" />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-20 z-40 mx-auto flex max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10 text-white font-mono text-[11px] font-bold uppercase tracking-[0.22em]">
        <span>{MYTH_COPY.index}</span>
        <span>{ATHLETE.handle}</span>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-40 mx-auto flex max-w-[1600px] flex-col gap-3 px-4 sm:px-6 lg:px-10 text-white">
        <p className="max-w-lg font-flow italic text-lg sm:text-xl leading-snug text-white">
          {MYTH_COPY.caption}
        </p>
        <div className="h-[2px] w-full bg-white/30">
          <div ref={progressRef} className="h-full origin-left bg-white" />
        </div>
      </div>
    </div>
  );
}
