export const TextTypes = {
  P: 'paragraph',
  Lead: 'lead',
  Intro: 'intro',
  Outcome: 'outcome',
  Emphasis: 'emphasis',
  Title: 'title',
  Code: 'code',
  Caption: 'caption',
} as const;

export type TextType = (typeof TextTypes)[keyof typeof TextTypes];

export const TextTones = {
  Default: 'toneDefault',
  Muted: 'toneMuted',
  Accent: 'toneAccent',
} as const;

export type TextTone = (typeof TextTones)[keyof typeof TextTones];
