export const brandColors = {
  deepForest: '#183C32',
  academicGreen: '#246B52',
  softSage: '#A6BBA8',
  warmIvory: '#F7F6F0',
  charcoal: '#202522',
  mutedGrey: '#858D87',
  gold: '#F2B84B',
} as const;

export const cssVariables = `
:root {
  --dn-deep-forest: ${brandColors.deepForest};
  --dn-academic-green: ${brandColors.academicGreen};
  --dn-soft-sage: ${brandColors.softSage};
  --dn-warm-ivory: ${brandColors.warmIvory};
  --dn-charcoal: ${brandColors.charcoal};
  --dn-muted-grey: ${brandColors.mutedGrey};
  --dn-gold: ${brandColors.gold};
}
`;
