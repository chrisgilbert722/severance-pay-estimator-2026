export interface SeveranceInput {
  annualSalary: number;
  yearsEmployed: number;
  formulaTier: string;
  state: string;
  includeBonus: boolean;
}

export interface SeveranceResult {
  severanceLow: number;
  severanceHigh: number;
  weeksLow: number;
  weeksHigh: number;
  grossPayoutLow: number;
  grossPayoutHigh: number;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const FORMULA_TIERS: Record<string, [number, number]> = {
  'standard': [1, 2],
  'generous': [2, 4],
  'executive': [3, 6],
  'minimal': [0.5, 1],
};

const STATE_MULTIPLIERS: Record<string, number> = {
  'CA': 1.05, 'NY': 1.05, 'MA': 1.03, 'IL': 1.02, 'WA': 1.03,
  'NJ': 1.02, 'CT': 1.02, 'CO': 1.01, 'TX': 1.0, 'FL': 1.0,
  'PA': 1.0, 'OH': 1.0, 'GA': 1.0, 'NC': 1.0, 'MI': 1.0,
  'OTHER': 1.0,
};

export function calculateSeverance(input: SeveranceInput): SeveranceResult {
  const tier = FORMULA_TIERS[input.formulaTier];
  const weeksPerYearLow = tier ? tier[0] : 1;
  const weeksPerYearHigh = tier ? tier[1] : 2;
  const stateMultiplier = STATE_MULTIPLIERS[input.state] ?? 1.0;

  const weeksLow = weeksPerYearLow * input.yearsEmployed;
  const weeksHigh = weeksPerYearHigh * input.yearsEmployed;

  const weeklyPay = input.annualSalary / 52;
  const bonusMultiplier = input.includeBonus ? 1.12 : 1.0;

  const severanceLow = weeklyPay * weeksLow * bonusMultiplier * stateMultiplier;
  const severanceHigh = weeklyPay * weeksHigh * bonusMultiplier * stateMultiplier;

  const breakdown: SeveranceResult['breakdown'] = [
    { label: 'Annual Salary', valueLow: fmt(input.annualSalary), valueHigh: fmt(input.annualSalary) },
    { label: 'Weekly Pay Rate', valueLow: fmt(weeklyPay), valueHigh: fmt(weeklyPay) },
    { label: 'Years of Employment', valueLow: String(input.yearsEmployed), valueHigh: String(input.yearsEmployed) },
    { label: 'Weeks per Year of Service', valueLow: String(weeksPerYearLow), valueHigh: String(weeksPerYearHigh) },
    { label: 'Total Weeks of Severance', valueLow: String(weeksLow), valueHigh: String(weeksHigh) },
    { label: 'Bonus Adjustment', valueLow: input.includeBonus ? '+12%' : 'None', valueHigh: input.includeBonus ? '+12%' : 'None' },
    { label: 'State Adjustment', valueLow: `×${stateMultiplier.toFixed(2)}`, valueHigh: `×${stateMultiplier.toFixed(2)}` },
  ];

  return {
    severanceLow,
    severanceHigh,
    weeksLow,
    weeksHigh,
    grossPayoutLow: severanceLow,
    grossPayoutHigh: severanceHigh,
    breakdown,
  };
}

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
