import { useState } from "react";

const examples = [
  ["Delivery takes five days.", "Contradicted", "The policy specifies three days."],
  ["Pickup is free.", "Supported", "The policy explicitly covers pickup."],
  ["Returns are free.", "Unverified", "The policy says nothing about returns."],
];

export default function ClaimExample() {
  const [choice, setChoice] = useState(0);
  const [, verdict, reason] = examples[choice];
  return (
    <div className="claim-example">
      <b>Try a sample reply</b>
      <p>Store policy — Pickup is free. Delivery takes three days.</p>
      <label>Choose a claim
        <select value={choice} onChange={e => setChoice(Number(e.target.value))}>
          {examples.map(([claim], i) => <option value={i} key={claim}>{claim}</option>)}
        </select>
      </label>
      <p aria-live="polite"><b>{verdict}.</b> {reason}</p>
    </div>
  );
}
