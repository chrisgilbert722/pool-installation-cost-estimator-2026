import React from 'react';
import type { PoolResult } from '../logic/poolCalculations';

interface ResultsPanelProps {
    result: PoolResult;
    poolType: string;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

const getTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
        'above-ground': 'Above-Ground',
        'vinyl': 'Vinyl Liner',
        'fiberglass': 'Fiberglass',
        'concrete': 'Concrete / Gunite'
    };
    return labels[type] || type;
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, poolType }) => {
    return (
        <div className="card" style={{ background: 'linear-gradient(135deg, #475569 0%, #334155 100%)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Pool Installation Cost ({getTypeLabel(poolType)})
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-1)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.85 }}>
                    {result.timelineNote.split('.')[0]}
                </p>
            </div>
        </div>
    );
};
