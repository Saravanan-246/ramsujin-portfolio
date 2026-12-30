import { useMemo, useState } from "react";
import { DECADE_PLATES } from "../data/achievements";
import JourneyCover from "../components/journey/JourneyCover";
import ContactWall from "../components/journey/ContactWall";
import PlateViewer from "../components/journey/PlateViewer";

const PLATE_LABELS = {
  "y-2017": { shortTitle: "FIRST IRON", stamp: "IRON" },
  "y-2018": { shortTitle: "STRENGTH", stamp: "BASE" },
  "y-2019": { shortTitle: "HYPERTROPHY", stamp: "IRON" },
  "y-2020": { shortTitle: "MOBILITY", stamp: "YOGA" },
  "y-2021": { shortTitle: "PREP", stamp: "IRON" },
  "y-2022-npc": { shortTitle: "NPC NATIONAL", stamp: "3RD" },
  "y-2023": { shortTitle: "REFINEMENT", stamp: "IRON" },
  "y-2024-si": { shortTitle: "MR. SOUTH INDIA", stamp: "CLASSIC" },
  "y-2024-tn": { shortTitle: "MR. TAMIL NADU", stamp: "OVERALL" },
  "y-2024-wff": { shortTitle: "WFF OVERALL", stamp: "OVERALL" },
  "y-2025-isy": { shortTitle: "ISY YOGA CUP", stamp: "GOLD" },
  "y-2025-world": { shortTitle: "WORLD YOGA", stamp: "GOLD" },
  "y-2026": { shortTitle: "ACTIVE", stamp: "YOGA" },
};

export default function JourneyPage() {
  const [activeIndex, setActiveIndex] = useState(null);

  const plates = useMemo(
    () =>
      DECADE_PLATES.map((plate, idx) => ({
        ...plate,
        idx,
        shortTitle: PLATE_LABELS[plate.id]?.shortTitle ?? plate.stage,
        stamp: PLATE_LABELS[plate.id]?.stamp ?? (plate.discipline === "IRON" ? "IRON" : "YOGA"),
      })),
    []
  );

  return (
    <div className="w-full overflow-x-clip bg-white text-[#0D0D0D]">
      <JourneyCover />
      <ContactWall plates={plates} onSelect={setActiveIndex} />
      <PlateViewer
        plates={plates}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </div>
  );
}
