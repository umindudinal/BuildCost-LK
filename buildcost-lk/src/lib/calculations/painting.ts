import { CalculationResult, MaterialItemBreakdown, MaterialRateMap } from '@/types/calculator';

export interface PaintInput {
  wallAreaSqFt: number;
  deductionSqFt?: number;
  coats?: number; // Default 2 coats
  includePutty: boolean;
  laborRatePerSqFt?: number;
}

export function calculatePainting(input: PaintInput, rates: MaterialRateMap): CalculationResult {
  const netArea = Math.max(0, input.wallAreaSqFt - (input.deductionSqFt || 0));
  const coats = input.coats ?? 2;

  const paintRate = rates['EMULSION_PAINT'] || { name: 'Interior Emulsion Paint', unit: 'Liter', priceLkr: 2400 };
  const puttyRate = rates['WALL_PUTTY_20KG'] || { name: 'Wall Putty (20kg)', unit: 'Bag', priceLkr: 2650 };

  // 1 liter covers ~110 sq.ft per coat
  const paintLiters = Math.ceil((netArea * coats) / 110);
  const materials: MaterialItemBreakdown[] = [
    {
      code: 'EMULSION_PAINT',
      name: paintRate.name,
      unit: paintRate.unit,
      quantity: paintLiters,
      unitPrice: paintRate.priceLkr,
      totalPrice: paintLiters * paintRate.priceLkr,
    },
  ];

  if (input.includePutty) {
    // 1 bag (20kg) putty covers ~180 sq.ft (2 coats)
    const puttyBags = Math.ceil(netArea / 180);
    materials.push({
      code: 'WALL_PUTTY_20KG',
      name: puttyRate.name,
      unit: puttyRate.unit,
      quantity: puttyBags,
      unitPrice: puttyRate.priceLkr,
      totalPrice: puttyBags * puttyRate.priceLkr,
    });
  }

  const materialSubtotal = materials.reduce((sum, item) => sum + item.totalPrice, 0);
  const laborRate = input.laborRatePerSqFt ?? (input.includePutty ? 75 : 40);
  const estimatedLaborCost = Math.round(netArea * laborRate);

  return {
    workType: 'PAINTING',
    netAreaSqFt: netArea,
    materials,
    materialSubtotal,
    estimatedLaborCost,
    grandTotal: materialSubtotal + estimatedLaborCost,
  };
}