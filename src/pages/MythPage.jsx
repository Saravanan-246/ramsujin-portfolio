import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MythBreak from "../components/myth/MythBreak";
import WorldRecordTeaser from "../components/myth/WorldRecordTeaser";

export default function MythPage() {
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(id);
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <MythBreak />
      <WorldRecordTeaser />
    </div>
  );
}
