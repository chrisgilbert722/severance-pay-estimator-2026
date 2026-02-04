import { SeveranceResult } from '../logic/severanceCalculations';

interface BreakdownTableProps { result: SeveranceResult; }

export default function BreakdownTable({ result }: BreakdownTableProps) {
    return (
        <div className="card">
            <h3 style={{ margin: '0 0 1rem' }}>Calculation Breakdown</h3>
            <table>
                <thead>
                    <tr>
                        <th>Factor</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    {result.breakdown.map((row, i) => (
                        <tr key={i}>
                            <td>{row.label}</td>
                            <td>{row.valueLow}</td>
                            <td>{row.valueHigh}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
