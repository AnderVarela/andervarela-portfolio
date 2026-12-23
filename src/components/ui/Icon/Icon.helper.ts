import { IconNames, type IconName } from './Icon.types';

interface IconDrawing {
  strokePath?: string;
  fillPath?: string;
}

/* Dibujos sobre una rejilla de 24 × 24. */
const DRAWING_BY_ICON_NAME: Record<IconName, IconDrawing> = {
  [IconNames.ArrowLeft]: { strokePath: 'M20 12H5M11 5.5L4.5 12l6.5 6.5' },
  [IconNames.ArrowRight]: { strokePath: 'M4 12h16M13.5 5.5L20 12l-6.5 6.5' },
  [IconNames.ArrowUpRight]: { strokePath: 'M6 18L18 6M8 6h10v10' },
  [IconNames.Close]: { strokePath: 'M5 5l14 14M19 5L5 19' },
  [IconNames.Contrast]: {
    strokePath: 'M12 3.6a8.4 8.4 0 1 0 0 16.8 8.4 8.4 0 0 0 0-16.8z',
    fillPath: 'M12 3.6a8.4 8.4 0 0 1 0 16.8z',
  },
  [IconNames.Menu]: { strokePath: 'M3.5 7.6h17M3.5 16.4h17' },
  [IconNames.Pause]: { fillPath: 'M4.5 3h5.25v18H4.5zM14.25 3h5.25v18h-5.25z' },
  [IconNames.Play]: { fillPath: 'M6 3l15 9-15 9z' },
};

export function getIconDrawing(name: IconName): IconDrawing {
  return DRAWING_BY_ICON_NAME[name];
}
