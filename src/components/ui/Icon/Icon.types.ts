export const IconNames = {
  ArrowLeft: 'arrowLeft',
  ArrowRight: 'arrowRight',
  ArrowUpRight: 'arrowUpRight',
  Close: 'close',
  Contrast: 'contrast',
  Menu: 'menu',
  Pause: 'pause',
  Play: 'play',
} as const;

export type IconName = (typeof IconNames)[keyof typeof IconNames];

export const IconSizes = {
  Small: 'small',
  Medium: 'medium',
  Large: 'large',
  /* Crece con la pantalla, para acompañar a un titular. */
  Fluid: 'fluid',
} as const;

export type IconSize = (typeof IconSizes)[keyof typeof IconSizes];
