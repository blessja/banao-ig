// src/plugins/typography.ts
import plugin from 'tailwindcss/plugin';
import { PluginUtils } from 'tailwindcss/types/config';

const typographyPlugin = plugin(function({ addUtilities }: any) {
  const newUtilities = {
    // Heading 3 Bold
    '.heading-3-bold': {
      fontSize: '1.75rem', // 28px
      lineHeight: '2rem', // 32px
      letterSpacing: '-2%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '700',
    },
    // Heading 3 Regular
    '.heading-3-regular': {
      fontSize: '1.75rem', // 28px
      lineHeight: '2rem', // 32px
      letterSpacing: '-2%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '400',
    },
    // Heading 4 Bold
    '.heading-4-bold': {
      fontSize: '1.5rem', // 24px
      lineHeight: '2rem', // 32px
      letterSpacing: '-2%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '700',
    },
    // Heading 4 Regular
    '.heading-4-regular': {
      fontSize: '1.5rem', // 24px
      lineHeight: '2rem', // 32px
      letterSpacing: '-2%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '400',
    },
    // Heading 5 Bold
    '.heading-5-bold': {
      fontSize: '1.25rem', // 20px
      lineHeight: '1.75rem', // 28px,
      letterSpacing: '-2%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '700',
    },
    // Heading 5 Regular
    '.heading-5-regular': {
      fontSize: '1.25rem', // 20px
      lineHeight: '1.75rem', // 28px,
      letterSpacing: '-2%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '400',
    },
    // Heading 6 Bold
    '.heading-6-bold': {
      fontSize: '1rem', // 16px
      lineHeight: '1.5rem', // 24px
      letterSpacing: '-1%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '700',
    },
    // Heading 6 Regular
    '.heading-6-regular': {
      fontSize: '1rem', // 16px
      lineHeight: '1.5rem', // 24px
      letterSpacing: '-1%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '400',
    },
    // Body Base-Bold
    '.body-base-bold': {
      fontSize: '0.875rem', // 14px
      lineHeight: '1.25rem', // 20px
      letterSpacing: '-0.5%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '700',
    },
    // Body Base-Medium
    '.body-base-medium': {
      fontSize: '0.875rem', // 14px
      lineHeight: '1.25rem', // 20px
      letterSpacing: '-1%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '700',
    },
    // Body Base-Regular
    '.body-base-regular': {
      fontSize: '0.875rem', // 14px
      lineHeight: '1.25rem', // 20px
      letterSpacing: '-2%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '400',
    },
    // Caption 13px-md
    '.caption-13px-md': {
      fontSize: '0.813rem', // 13px
      lineHeight: '1rem', // 16px
      letterSpacing: '-2%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '700',
    },
    // Caption 12px-md
    '.caption-12px-md': {
      fontSize: '0.75rem', // 12px
      lineHeight: '0.875rem', // 14px
      letterSpacing: '-1%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '700',
    },
    // Sub 13px-md
    '.sub-13px-md': {
      fontSize: '0.813rem', // 13px
      lineHeight: '1rem', // 16px
      letterSpacing: '-2%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '500',
    },
    // Sub 12px-md
    '.sub-12px-md': {
      fontSize: '0.75rem', // 12px
      lineHeight: '0.875rem', // 14px
      letterSpacing: '-1%',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '500',
    },
  };

  addUtilities(newUtilities, ['responsive']);
});

export default typographyPlugin;
