import { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { AdContainer } from './components/AdContainer';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { calculatePoolCost } from './logic/poolCalculations';
import type { PoolInput } from './logic/poolCalculations';

function App() {
  const [values, setValues] = useState<PoolInput>({
    poolType: 'vinyl',
    poolSize: 'medium',
    shape: 'standard',
    features: {
      heater: false,
      saltwater: false,
      lighting: false,
      waterFeatures: false
    },
    installationType: 'new',
    yardAccess: 'easy'
  });

  const handleChange = (field: string, value: string | boolean) => {
    if (field.startsWith('features.')) {
      const featureName = field.split('.')[1] as keyof PoolInput['features'];
      setValues(prev => ({
        ...prev,
        features: { ...prev.features, [featureName]: value }
      }));
    } else {
      setValues(prev => ({ ...prev, [field]: value }));
    }
  };

  const result = calculatePoolCost(values);

  return (
    <>
      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <Header />
        <InputCard values={values} onChange={handleChange} />
        <ResultsPanel result={result} poolType={values.poolType} />
        <AdContainer slotId="native-slot-placeholder" sticky={false} />
        <BreakdownTable result={result} />
        <SEOText />
        <Footer />
        <AdContainer slotId="sticky-footer-placeholder" sticky={true} />
      </main>
    </>
  );
}

export default App;
