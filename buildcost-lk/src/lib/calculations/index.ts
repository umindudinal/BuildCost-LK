export * from './masonry';
export * from './tiling';
export * from './painting';

import { MaterialRateMap } from '@/types/calculator';

export const DEFAULT_SL_RATES: MaterialRateMap = {
  CEMENT_50KG: { name: 'Portland Cement (50kg Bag)', unit: 'Bag', priceLkr: 2350 },
  BLOCK_4_INCH: { name: 'Cement Hollow Block (4")', unit: 'Nos', priceLkr: 115 },
  BLOCK_6_INCH: { name: 'Cement Hollow Block (6")', unit: 'Nos', priceLkr: 155 },
  RIVER_SAND: { name: 'Washed River Sand', unit: 'Cube', priceLkr: 26000 },
  FLOOR_TILE_2X2: { name: 'Porcelain Floor Tile (2ft x 2ft)', unit: 'Sq.ft', priceLkr: 480 },
  TILE_ADHESIVE_25KG: { name: 'Tile Adhesive (25kg Bag)', unit: 'Bag', priceLkr: 1950 },
  EMULSION_PAINT: { name: 'Interior Emulsion Paint', unit: 'Liter', priceLkr: 2400 },
  WALL_PUTTY_20KG: { name: 'Skim Coat / Wall Putty (20kg)', unit: 'Bag', priceLkr: 2650 },
};