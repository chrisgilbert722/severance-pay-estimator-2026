import { SeveranceResult } from '../logic/severanceCalculations';

interface ResultsPanelProps { result: SeveranceResult; }

const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Severance Pay Range</h2>
            <div className="hero-number">{fmt(result.severanceLow)} – {fmt(result.severanceHigh)}</div>
            <div className="hero-label">Informational estimate only — not legal advice</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{result.weeksLow} – {result.weeksHigh}</div>
                    <div className="stat-label">Weeks of Pay</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{fmt(result.grossPayoutLow)}</div>
                    <div className="stat-label">Gross Payout (Low)</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{fmt(result.grossPayoutHigh)}</div>
                    <div className="stat-label">Gross Payout (High)</div>
                </div>
            </div>
        </div>
    );
}
