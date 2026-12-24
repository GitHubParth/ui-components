import { extendTailwindMerge, type ClassNameValue } from 'tailwind-merge'

// Teach tailwind-merge the library's own token names so a caller's `rounded-full` or
// `shadow-none` replaces ours instead of fighting it in the cascade.
const merge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['ui-sm', 'ui', 'ui-lg', 'ui-xl'],
      shadow: ['ui-xs', 'ui-button', 'ui-pop', 'ui-modal'],
      animate: [
        'ui-pop', 'ui-fade-in', 'ui-fade-out', 'ui-modal-in', 'ui-modal-out',
        'ui-message', 'ui-shimmer', 'ui-progress', 'ui-check',
      ],
    },
  },
})

/** Joins class names; when two Tailwind utilities conflict, the later one wins. */
export function cn(...classes: ClassNameValue[]): string {
  return merge(...classes)
}
