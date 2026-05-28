import { Check } from "lucide-react";

const labels = ["Personal", "Shop", "Documents", "Bank", "Review"];

export default function KycStepper({ step }) {
  return (
    <div className="grid gap-3 sm:grid-cols-5">
      {labels.map((label, index) => {
        const active = index === step;
        const done = index < step;
        return (
          <div key={label} className={`step-card ${active ? "step-active" : ""} ${done ? "step-done" : ""}`}>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/5 text-xs">
              {done ? <Check size={15} /> : index + 1}
            </span>
            <span className="text-sm font-medium">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
