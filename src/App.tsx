import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import AdContainer from './components/AdContainer';
import Footer from './components/Footer';
import { calculateSeverance, SeveranceInput } from './logic/severanceCalculations';

export default function App() {
    const [inputs, setInputs] = useState<SeveranceInput>({
        annualSalary: 85000,
        yearsEmployed: 5,
        formulaTier: 'standard',
        state: 'CA',
        includeBonus: false,
    });
    const result = calculateSeverance(inputs);
    return (
        <div className="container">
            <Header />
            <AdContainer slot="top-banner" format="horizontal" />
            <ResultsPanel result={result} />
            <InputCard inputs={inputs} setInputs={setInputs} />
            <BreakdownTable result={result} />
            <AdContainer slot="mid-content" format="rectangle" />
            <SEOText />
            <Footer />
            <AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
