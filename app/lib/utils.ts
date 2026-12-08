import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'text-color': ['text-heading', 'text-subheading', 'text-description'],
      'font-size': ['text-heading-size', 'text-subheading-size', 'text-description-size'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}