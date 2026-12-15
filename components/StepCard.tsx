import type { Step } from "@/types";

interface StepCardProps {
  step: Step;
}

function StepCard({ step }: StepCardProps) {
  return (
    <div className="card">
      <div className={step.num === 4 ? "step-num highlight-num" : "step-num"}>
        {step.num}
      </div>
      <h3>{step.title}</h3>
      <p>{step.desc}</p>
    </div>
  );
}

export default StepCard;
