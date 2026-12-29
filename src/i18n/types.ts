export const LANGS = ['en', 'fr'] as const;
export type Lang = (typeof LANGS)[number];

/** A piece of content written in every supported language. */
export type L = Record<Lang, string>;
/** A list of content items written in every supported language. */
export type LList = Record<Lang, string[]>;
