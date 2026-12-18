const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "UTC",
});
const relativeFormatter = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });

const MS_PAR_JOUR = 24 * 60 * 60 * 1000;

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

export function daysUntil(iso: string, aujourdhui: Date = new Date()): number {
  const cible = new Date(iso).getTime();
  const debut = new Date(toIsoDate(aujourdhui)).getTime();
  return Math.round((cible - debut) / MS_PAR_JOUR);
}

export function formatDueIn(iso: string): string {
  return relativeFormatter.format(daysUntil(iso), "day");
}

export function addDays(date: Date, days: number): Date {
  const resultat = new Date(date);
  resultat.setDate(resultat.getDate() + days);
  return resultat;
}

export function toIsoDate(date: Date): string {
  const annee = date.getFullYear();
  const mois = String(date.getMonth() + 1).padStart(2, "0");
  const jour = String(date.getDate()).padStart(2, "0");
  return `${annee}-${mois}-${jour}`;
}