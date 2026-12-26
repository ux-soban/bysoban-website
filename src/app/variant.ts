/** Draft only: which hero to show. "a" is the site as it stands. */
export const variant = (): string => (globalThis as { BYSOBAN_VARIANT?: string }).BYSOBAN_VARIANT ?? "a";
