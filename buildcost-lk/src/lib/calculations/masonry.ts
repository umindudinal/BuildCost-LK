import { CalculationResult, MaterialItemBreakdown, MaterialRateMap } from '@/types/calculator';

export interface WallInput {
  lengthFt: number;
  heightFt: number;
  deductionSqFt?: number; // Doors & windows area
  blockType: '4_INCH' | '6_INCH';
  includePlastering: boolean;
  laborRatePerSqFt?: number;
}

export function calculateBlockWall(input: WallInput, rates: MaterialRateMap): CalculationResult {
  const grossArea = input.lengthFt * input.heightFt;
  const netArea = Math.max(0, grossArea - (input.deductionSqFt || 0));

  const blockCode = input.blockType === '4_INCH' ? 'BLOCK_4_INCH' : 'BLOCK_6_INCH';
  const blockRate = rates[blockCode] || { name: 'Cement Block', unit: 'Nos', priceLkr: 115, wastagePercent: 5 };
  const cementRate = rates['CEMENT_50KG'] || { name: 'Portland Cement (50kg)', unit: 'Bag', priceLkr: 2350 };
  const sandRate = rates['RIVER_SAND'] || { name: 'River Sand', unit: 'Cube', priceLkr: 26000 };

  // Thumb rules per 100 sq.ft: ~112 blocks (with 5% wastage), 1.5 cement bags, 0.15 sand cubes
  const blocksNeeded = Math.ceil((netArea / 100) * 112);
  let cementBags = (netArea / 100) * 1.5;
  let sandCubes = (netArea / 100) * 0.15;

  // Add both-side plastering if selected (per 100 sq.ft: ~3.2 bags cement, 0.35 cubes sand)
  if (input.includePlastering) {
    cementBags += (netArea / 100) * 3.2;
    sandCubes += (netArea / 100) * 0.35;
  }

  cementBags = Math.ceil(cementBags * 10) / 10; // Round to 1 decimal
  sandCubes = Math.ceil(sandCubes * 100) / 100; // Round to 2 decimals

  const materials: MaterialItemBreakdown[] = [
    {
      code: blockCode,
      name: blockRate.name,
      unit: blockRate.unit,
      quantity: blocksNeeded,
      unitPrice: blockRate.priceLkr,
      totalPrice: blocksNeeded * blockRate.priceLkr,
    },
    {
      code: 'CEMENT_50KG',
      name: cementRate.name,
      unit: cementRate.unit,
      quantity: Math.ceil(cementBags),
      unitPrice: cementRate.priceLkr,
      totalPrice: Math.ceil(cementBags) * cementRate.priceLkr,
    },
    {
      code: 'RIVER_SAND',
      name: sandRate.name,
      unit: sandRate.unit,
      quantity: sandCubes,
      unitPrice: sandRate.priceLkr,
      totalPrice: Math.round(sandCubes * sandRate.priceLkr),
    },
  ];

  const materialSubtotal = materials.reduce((sum, item) => sum + item.totalPrice, 0);
  const laborRate = input.laborRatePerSqFt ?? (input.includePlastering ? 180 : 95);
  const estimatedLaborCost = Math.round(netArea * laborRate);

  return {
    workType: 'BLOCK_WALL',
    netAreaSqFt: netArea,
    materials,
    materialSubtotal,
    estimatedLaborCost,
    grandTotal: materialSubtotal + estimatedLaborCost,
  };
}