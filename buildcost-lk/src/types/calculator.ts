export type WorkType = 'BLOCK_WALL' | 'PLASTERING' | 'FLOOR_TILING' | 'PAINTING';

export interface MaterialRateMap {
  [code: string]: {
    name: string;
    unit: string;
    priceLkr: number;
    wastagePercent?: number;
  };
}

export interface MaterialItemBreakdown {
  code: string;
  name: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface CalculationResult {
  workType: WorkType;
  netAreaSqFt: number;
  materials: MaterialItemBreakdown[];
  materialSubtotal: number;
  estimatedLaborCost: number;
  grandTotal: number;
}