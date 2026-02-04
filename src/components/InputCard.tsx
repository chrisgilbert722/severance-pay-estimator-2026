import { SeveranceInput } from '../logic/severanceCalculations';

interface InputCardProps {
    inputs: SeveranceInput;
    setInputs: React.Dispatch<React.SetStateAction<SeveranceInput>>;
}

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group">
                    <label>Annual Salary ($)</label>
                    <input type="number" min="0" step="5000" value={inputs.annualSalary} onChange={e => setInputs(prev => ({ ...prev, annualSalary: Number(e.target.value) }))} />
                </div>
                <div className="input-group">
                    <label>Years of Employment</label>
                    <input type="number" min="0" max="50" step="1" value={inputs.yearsEmployed} onChange={e => setInputs(prev => ({ ...prev, yearsEmployed: Number(e.target.value) }))} />
                </div>
                <div className="input-group">
                    <label>Severance Formula Tier</label>
                    <select value={inputs.formulaTier} onChange={e => setInputs(prev => ({ ...prev, formulaTier: e.target.value }))}>
                        <option value="minimal">Minimal (0.5–1 week per year)</option>
                        <option value="standard">Standard (1–2 weeks per year)</option>
                        <option value="generous">Generous (2–4 weeks per year)</option>
                        <option value="executive">Executive (3–6 weeks per year)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label>State / Location</label>
                    <select value={inputs.state} onChange={e => setInputs(prev => ({ ...prev, state: e.target.value }))}>
                        <option value="CA">California</option>
                        <option value="NY">New York</option>
                        <option value="MA">Massachusetts</option>
                        <option value="IL">Illinois</option>
                        <option value="WA">Washington</option>
                        <option value="NJ">New Jersey</option>
                        <option value="CT">Connecticut</option>
                        <option value="CO">Colorado</option>
                        <option value="TX">Texas</option>
                        <option value="FL">Florida</option>
                        <option value="PA">Pennsylvania</option>
                        <option value="OH">Ohio</option>
                        <option value="GA">Georgia</option>
                        <option value="NC">North Carolina</option>
                        <option value="MI">Michigan</option>
                        <option value="OTHER">Other State</option>
                    </select>
                </div>
                <div className="input-group">
                    <label>Include Bonus in Calculation?</label>
                    <select value={inputs.includeBonus ? 'yes' : 'no'} onChange={e => setInputs(prev => ({ ...prev, includeBonus: e.target.value === 'yes' }))}>
                        <option value="no">No</option>
                        <option value="yes">Yes (estimated +12%)</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
