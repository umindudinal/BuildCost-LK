import { CalculationResult, MaterialItemBreakdown, MaterialRateMap } from '@/types/calculator';

export interface TileInput {
  lengthFt: number;
  widthFt: number;
  wastagePercent?: number; // Default 10%
  laborRatePerSqFt?: number;
}

export function calculateFloorTiling(input: TileInput, rates: MaterialRateMap): CalculationResult {
  const netArea = input.lengthFt * input.widthFt;
  const wastage = input.wastagePercent ?? 10;
  const totalTileSqFt = Math.ceil(netArea * (1 + wastage / 100));

  const tileRate = rates['FLOOR_TILE_2X2'] || { name: 'Porcelain Floor Tile (2ft x 2ft)', unit: 'Sq.ft', priceLkr: 480 };
  const adhesiveRate = rates['TILE_ADHESIVE_25KG'] || { name: 'Tile Adhesive (25kg)', unit: 'Bag', priceLkr: 1950 };

  // 1 bag (25kg) of tile adhesive covers roughly 38 sq.ft
  const adhesiveBags = Math.ceil(netArea / 38);

  const materials: MaterialItemBreakdown[] = [
    {
      code: 'FLOOR_TILE_2X2',
      name: tileRate.name,
      unit: tileRate.unit,
      quantity: totalTileSqFt,
      unitPrice: tileRate.priceLkr,
      totalPrice: totalTileSqFt * tileRate.priceLkr,
    },
    {
      code: 'TILE_ADHESIVE_25KG',
      name: adhesiveRate.name,
      unit: adhesiveRate.unit,
      quantity: adhesiveBags,
      unitPrice: adhesiveRate.priceLkr,
      totalPrice: adhesiveBags * adhesiveRate.priceLkr,
    },
  ];

  const materialSubtotal = materials.reduce((sum, item) => sum + item.totalPrice, 0);
  const laborRate = input.laborRatePerSqFt ?? 160;
  const estimatedLaborCost = Math.round(netArea * laborRate);

  return {
    workType: 'FLOOR_TILING',
    netAreaSqFt: netArea,
    materials,
    materialSubtotal,
    estimatedLaborCost,
    grandTotal: materialSubtotal + estimatedLaborCost,
  };
}