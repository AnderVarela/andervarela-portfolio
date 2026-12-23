export const ButtonVariants = {
  Primary: 'primary',
  Secondary: 'secondary',
} as const;

export type ButtonVariant = (typeof ButtonVariants)[keyof typeof ButtonVariants];
