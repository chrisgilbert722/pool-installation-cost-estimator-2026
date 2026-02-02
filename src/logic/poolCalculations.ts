export interface PoolInput {
    poolType: 'above-ground' | 'vinyl' | 'fiberglass' | 'concrete';
    poolSize: 'small' | 'medium' | 'large';
    shape: 'standard' | 'custom';
    features: {
        heater: boolean;
        saltwater: boolean;
        lighting: boolean;
        waterFeatures: boolean;
    };
    installationType: 'new' | 'replacement';
    yardAccess: 'easy' | 'moderate' | 'difficult';
}

export interface PoolResult {
    totalLow: number;
    totalHigh: number;
    baseCostLow: number;
    baseCostHigh: number;
    featureCostLow: number;
    featureCostHigh: number;
    laborCostLow: number;
    laborCostHigh: number;
    heaterCostLow: number;
    heaterCostHigh: number;
    saltwaterCostLow: number;
    saltwaterCostHigh: number;
    lightingCostLow: number;
    lightingCostHigh: number;
    waterFeaturesCostLow: number;
    waterFeaturesCostHigh: number;
    maintenanceNote: string;
    timelineNote: string;
}

const BASE_COSTS: Record<string, { low: number; high: number }> = {
    'above-ground': { low: 2500, high: 6000 },
    'vinyl': { low: 25000, high: 45000 },
    'fiberglass': { low: 35000, high: 65000 },
    'concrete': { low: 50000, high: 100000 }
};

const SIZE_MULTIPLIERS: Record<string, number> = {
    'small': 1.0,
    'medium': 1.20,
    'large': 1.40
};

const ACCESS_MULTIPLIERS: Record<string, number> = {
    'easy': 1.0,
    'moderate': 1.10,
    'difficult': 1.25
};

const FEATURE_COSTS: Record<string, { low: number; high: number }> = {
    'heater': { low: 2500, high: 5000 },
    'saltwater': { low: 1500, high: 3000 },
    'lighting': { low: 800, high: 2000 },
    'waterFeatures': { low: 1500, high: 4000 }
};

const MAINTENANCE_NOTES: Record<string, string> = {
    'above-ground': 'Annual maintenance: $500-$1,500. Liner replacement every 5-10 years ($500-$1,500).',
    'vinyl': 'Annual maintenance: $1,000-$2,500. Liner replacement every 7-15 years ($3,000-$6,000).',
    'fiberglass': 'Annual maintenance: $800-$2,000. Lowest long-term maintenance of in-ground options.',
    'concrete': 'Annual maintenance: $1,500-$3,500. Resurfacing needed every 10-15 years ($5,000-$15,000).'
};

const TIMELINE_NOTES: Record<string, string> = {
    'above-ground': 'Installation: 1-3 days. Can often be DIY or semi-professional.',
    'vinyl': 'Installation: 2-4 weeks. Includes excavation, wall installation, and liner fitting.',
    'fiberglass': 'Installation: 2-4 weeks. Shell delivered and set by crane, fastest in-ground option.',
    'concrete': 'Installation: 3-6 months. Includes excavation, steel framework, spraying, curing, and finishing.'
};

export function calculatePoolCost(input: PoolInput): PoolResult {
    // Base cost by pool type
    const baseCost = BASE_COSTS[input.poolType];
    let costLow = baseCost.low;
    let costHigh = baseCost.high;

    // Apply size modifier
    const sizeMultiplier = SIZE_MULTIPLIERS[input.poolSize];
    costLow = Math.round(costLow * sizeMultiplier);
    costHigh = Math.round(costHigh * sizeMultiplier);

    // Apply custom shape modifier
    if (input.shape === 'custom') {
        costLow = Math.round(costLow * 1.15);
        costHigh = Math.round(costHigh * 1.15);
    }

    // Apply replacement discount
    if (input.installationType === 'replacement') {
        costLow = Math.round(costLow * 0.90);
        costHigh = Math.round(costHigh * 0.90);
    }

    // Apply yard access modifier
    const accessMultiplier = ACCESS_MULTIPLIERS[input.yardAccess];
    costLow = Math.round(costLow * accessMultiplier);
    costHigh = Math.round(costHigh * accessMultiplier);

    // Store base pool cost after modifiers (for breakdown)
    const baseCostLow = costLow;
    const baseCostHigh = costHigh;

    // Calculate feature costs
    let featureCostLow = 0;
    let featureCostHigh = 0;

    const heaterCostLow = input.features.heater ? FEATURE_COSTS.heater.low : 0;
    const heaterCostHigh = input.features.heater ? FEATURE_COSTS.heater.high : 0;
    featureCostLow += heaterCostLow;
    featureCostHigh += heaterCostHigh;

    const saltwaterCostLow = input.features.saltwater ? FEATURE_COSTS.saltwater.low : 0;
    const saltwaterCostHigh = input.features.saltwater ? FEATURE_COSTS.saltwater.high : 0;
    featureCostLow += saltwaterCostLow;
    featureCostHigh += saltwaterCostHigh;

    const lightingCostLow = input.features.lighting ? FEATURE_COSTS.lighting.low : 0;
    const lightingCostHigh = input.features.lighting ? FEATURE_COSTS.lighting.high : 0;
    featureCostLow += lightingCostLow;
    featureCostHigh += lightingCostHigh;

    const waterFeaturesCostLow = input.features.waterFeatures ? FEATURE_COSTS.waterFeatures.low : 0;
    const waterFeaturesCostHigh = input.features.waterFeatures ? FEATURE_COSTS.waterFeatures.high : 0;
    featureCostLow += waterFeaturesCostLow;
    featureCostHigh += waterFeaturesCostHigh;

    // Estimate labor portion (typically 30-40% for in-ground, less for above-ground)
    const laborPercent = input.poolType === 'above-ground' ? 0.20 : 0.35;
    const laborCostLow = Math.round(baseCostLow * laborPercent);
    const laborCostHigh = Math.round(baseCostHigh * laborPercent);

    // Calculate totals
    const totalLow = baseCostLow + featureCostLow;
    const totalHigh = baseCostHigh + featureCostHigh;

    return {
        totalLow,
        totalHigh,
        baseCostLow,
        baseCostHigh,
        featureCostLow,
        featureCostHigh,
        laborCostLow,
        laborCostHigh,
        heaterCostLow,
        heaterCostHigh,
        saltwaterCostLow,
        saltwaterCostHigh,
        lightingCostLow,
        lightingCostHigh,
        waterFeaturesCostLow,
        waterFeaturesCostHigh,
        maintenanceNote: MAINTENANCE_NOTES[input.poolType],
        timelineNote: TIMELINE_NOTES[input.poolType]
    };
}
