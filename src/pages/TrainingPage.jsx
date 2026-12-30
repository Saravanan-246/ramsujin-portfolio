import { CLIENT_RESULTS } from "../data/training";
import ProofMasthead from "../components/training/ProofMasthead";
import CaseDiptych from "../components/training/CaseDiptych";
import ProofLedger from "../components/training/ProofLedger";

// Split real dataset: paired or top flagship records feed CaseDiptych; remaining feed ProofLedger
const paired = CLIENT_RESULTS.filter((c) => c.beforeImage && c.afterImage);
const hasPairs = paired.length > 0;
const DIPTYCH_CASES = hasPairs ? paired : CLIENT_RESULTS.slice(0, 3);
const LEDGER_CASES = hasPairs
  ? CLIENT_RESULTS.filter((c) => !(c.beforeImage && c.afterImage))
  : CLIENT_RESULTS.slice(3);

// Alternate Dark / Light starting dark after white ProofMasthead; ProofLedger takes opposite of final diptych
const LEDGER_THEME = DIPTYCH_CASES.length % 2 === 1 ? "light" : "dark";

export default function TrainingPage() {
  return (
    <div className="mt-16 min-h-screen w-full overflow-x-clip bg-white text-[#0D0D0D]">
      <ProofMasthead totalCount={CLIENT_RESULTS.length} />

      {DIPTYCH_CASES.map((entry, idx) => (
        <CaseDiptych
          key={entry.id}
          entry={entry}
          theme={idx % 2 === 0 ? "dark" : "light"}
        />
      ))}

      {LEDGER_CASES.length > 0 && (
        <ProofLedger
          entries={LEDGER_CASES}
          totalCount={CLIENT_RESULTS.length}
          theme={LEDGER_THEME}
        />
      )}
    </div>
  );
}
