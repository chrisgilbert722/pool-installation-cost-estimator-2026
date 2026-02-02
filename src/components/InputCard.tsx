import React from 'react';
import type { PoolInput } from '../logic/poolCalculations';

interface InputCardProps {
    values: PoolInput;
    onChange: (field: string, value: string | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    const handleFeatureChange = (feature: keyof PoolInput['features'], checked: boolean) => {
        onChange(`features.${feature}`, checked);
    };

    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="poolType">Pool Type</label>
                    <select
                        id="poolType"
                        value={values.poolType}
                        onChange={(e) => onChange('poolType', e.target.value)}
                    >
                        <option value="above-ground">Above-Ground</option>
                        <option value="vinyl">In-Ground (Vinyl Liner)</option>
                        <option value="fiberglass">In-Ground (Fiberglass)</option>
                        <option value="concrete">In-Ground (Concrete / Gunite)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="poolSize">Pool Size</label>
                    <select
                        id="poolSize"
                        value={values.poolSize}
                        onChange={(e) => onChange('poolSize', e.target.value)}
                    >
                        <option value="small">Small (12x24 ft or smaller)</option>
                        <option value="medium">Medium (14x28 to 16x32 ft)</option>
                        <option value="large">Large (18x36 ft or larger)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="shape">Shape</label>
                    <select
                        id="shape"
                        value={values.shape}
                        onChange={(e) => onChange('shape', e.target.value)}
                    >
                        <option value="standard">Standard (Rectangular / Oval)</option>
                        <option value="custom">Custom Shape</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="installationType">Installation Type</label>
                    <select
                        id="installationType"
                        value={values.installationType}
                        onChange={(e) => onChange('installationType', e.target.value)}
                    >
                        <option value="new">New Installation</option>
                        <option value="replacement">Replacement</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="yardAccess">Yard Access</label>
                    <select
                        id="yardAccess"
                        value={values.yardAccess}
                        onChange={(e) => onChange('yardAccess', e.target.value)}
                    >
                        <option value="easy">Easy (Wide, clear access)</option>
                        <option value="moderate">Moderate (Some obstacles)</option>
                        <option value="difficult">Difficult (Tight / sloped)</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <label style={{ marginBottom: 'var(--space-3)', display: 'block' }}>Optional Features</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--space-3)' }}>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="heater"
                            checked={values.features.heater}
                            onChange={(e) => handleFeatureChange('heater', e.target.checked)}
                        />
                        <label htmlFor="heater">Pool Heater</label>
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="saltwater"
                            checked={values.features.saltwater}
                            onChange={(e) => handleFeatureChange('saltwater', e.target.checked)}
                        />
                        <label htmlFor="saltwater">Saltwater System</label>
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="lighting"
                            checked={values.features.lighting}
                            onChange={(e) => handleFeatureChange('lighting', e.target.checked)}
                        />
                        <label htmlFor="lighting">LED Lighting</label>
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="waterFeatures"
                            checked={values.features.waterFeatures}
                            onChange={(e) => handleFeatureChange('waterFeatures', e.target.checked)}
                        />
                        <label htmlFor="waterFeatures">Water Features</label>
                    </div>
                </div>
            </div>
        </div>
    );
};
