import { fr } from './fr';

/** Les langues de la vitrine. L'anglais arrivera avec src/i18n/en.ts. */
export type Langue = 'fr';
export const LANGUE_PAR_DEFAUT: Langue = 'fr';

/** La forme des textes : toute nouvelle langue reprend exactement ces clés. */
export type Textes = typeof fr;

const TEXTES: Record<Langue, Textes> = { fr };

/** Ce que chaque langue écrit dans les balises : `<html lang>` et `og:locale`. */
export const BALISES: Record<Langue, { html: string; ogLocale: string }> = {
  fr: { html: 'fr', ogLocale: 'fr_FR' },
};

export function textes(langue: Langue = LANGUE_PAR_DEFAUT): Textes {
  return TEXTES[langue];
}
