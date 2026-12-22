// Les liens vers l'app et l'adresse de contact : une seule source.
// Avant, chaque composant recopiait l'adresse d'inscription.

export const APP = 'https://app.kneadmanager.com';
export const CONTACT = 'contact@kneadmanager.com';

export type Intention = { plan: 'solo' | 'team'; billing: 'monthly' | 'yearly' };

/**
 * Le lien « Essai gratuit » vers l'inscription. Avec une intention, l'app
 * enchaîne sur le paiement du plan choisi (#signup?plan=…&billing=…).
 * Équipe passe par l'inscription puis le Checkout automatique (mois offert) :
 * plus de Payment Link Stripe, qui rattachait le paiement au compte par l'email seul.
 */
export function lienInscription(intention?: Intention): string {
  const base = `${APP}/#signup`;
  return intention ? `${base}?plan=${intention.plan}&billing=${intention.billing}` : base;
}

export const MAILTO_CONTACT = `mailto:${CONTACT}`;
