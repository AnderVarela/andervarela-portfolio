export const HeadingTypes = {
  Section: 'section',
  Statement: 'statement',
  Company: 'company',
  Group: 'group',
  Card: 'card',
  FeaturedCard: 'featuredCard',
  Block: 'block',
  Detail: 'detail',
} as const;

export type HeadingType = (typeof HeadingTypes)[keyof typeof HeadingTypes];

export const HeadingLevels = {
  Section: 2,
  Subsection: 3,
  Item: 4,
} as const;

export type HeadingLevel = (typeof HeadingLevels)[keyof typeof HeadingLevels];
