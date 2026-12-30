import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="min-h-[100svh] w-full bg-[#D31027] text-white flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-white/90">
        OFF THE RECORD
      </p>
      <h1 className="mt-3 font-iron text-[clamp(7rem,26vw,18rem)] uppercase leading-[0.8] tracking-[-0.03em] text-white">
        404
      </h1>
      <p className="mt-4 max-w-md font-flow italic text-2xl sm:text-3xl text-white/95">
        This plate does not exist inside the 2017–2026 monograph.
      </p>
      <Link
        to="/"
        className="mt-9 inline-flex min-h-[48px] items-center gap-2 bg-white px-7 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#D31027] transition-colors hover:bg-[#111111] hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>RETURN HOME</span>
      </Link>
    </section>
  );
}
