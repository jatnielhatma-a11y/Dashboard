export type RiskLevel = "GREEN" | "AMBER" | "RED";

export type RiskInput = {
  nsDisruption: boolean;
  severeWeather: boolean;
  bufferMinutes: number;
};

export function calculateRisk(input: RiskInput): RiskLevel {
  if (input.nsDisruption || input.bufferMinutes < 5) return "RED";
  if (input.severeWeather || input.bufferMinutes < 12) return "AMBER";
  return "GREEN";
}

export function riskClass(risk: RiskLevel): string {
  return risk.toLowerCase();
}
