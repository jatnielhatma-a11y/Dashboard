import { useMemo, useState } from "react";
import { calculateRisk, riskClass } from "../lib/riskEngine";

export function RiskSimulator() {
  const [nsDisruption, setNsDisruption] = useState(false);
  const [severeWeather, setSevereWeather] = useState(false);
  const [bufferMinutes, setBufferMinutes] = useState(15);

  const risk = useMemo(
    () => calculateRisk({ nsDisruption, severeWeather, bufferMinutes }),
    [nsDisruption, severeWeather, bufferMinutes]
  );

  return (
    <div className="risk-sim">
      <label>
        <input type="checkbox" checked={nsDisruption} onChange={(e) => setNsDisruption(e.target.checked)} />
        NS disruption active
      </label>
      <label>
        <input type="checkbox" checked={severeWeather} onChange={(e) => setSevereWeather(e.target.checked)} />
        Severe weather risk
      </label>
      <label>
        Arrival buffer: {bufferMinutes} min
        <input type="range" min="0" max="30" value={bufferMinutes} onChange={(e) => setBufferMinutes(Number(e.target.value))} />
      </label>
      <p className={`status ${riskClass(risk)}`}>Current risk: {risk}</p>
    </div>
  );
}
