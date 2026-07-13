import React from "react";
import { Building2, User } from "lucide-react";
import Chip from "./Chip";
import ModeCard from "./ModeCard";

export default function ModeSelect({ onPick }) {
  return (
    <section className="py-16">
      <Chip>Step 1 of 3</Chip>
      <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">Who's being diagnosed?</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        <ModeCard
          icon={Building2}
          title="Business / SME"
          desc="Cross-border transfers, FX conversion margins, overdraft & short-term loan rates."
          onClick={() => onPick("business")}
        />
        <ModeCard
          icon={User}
          title="Individual"
          desc="Mortgages, personal loans, and international remittances to major corridors."
          onClick={() => onPick("individual")}
        />
      </div>
    </section>
  );
}
