export const tierAmounts = { start: 4900, plus: 8900, premium: 11900, "premium-plus": 15900 } as const;
export type TemplateTier = keyof typeof tierAmounts;
export const tiers = Object.keys(tierAmounts) as TemplateTier[];
export const formatAMD = (amount: number) => amount.toLocaleString("en-US") + " ֏";
export const tierPrices = Object.fromEntries(tiers.map((tier) => [tier, formatAMD(tierAmounts[tier])])) as Record<TemplateTier, string>;
export const tierLabels: Record<TemplateTier, string> = {
  start: "Start", plus: "Plus", premium: "Premium", "premium-plus": "Premium+",
};
// TODO(owner): supply the contents of each package before rendering feature lists.
export const legacyTiers: Record<string, TemplateTier> = {
  "standart-start": "start", "standart-classic": "plus", "standart-plus": "premium",
  "premium-start": "premium-plus", "premium-classic": "premium-plus",
};
export function parseTier(tier: string | undefined): TemplateTier | "all" {
  if (!tier) return "all";
  return legacyTiers[tier] ?? (Object.hasOwn(tierPrices, tier) ? tier as TemplateTier : "all");
}
export function packagePriceAnswer(language: "hy" | "ru" | "en" = "hy") {
  const separator = language === "hy" ? "՝ " : ": ";
  return tiers.map((tier) => tierLabels[tier] + separator + tierPrices[tier]).join(", ") + (language === "hy" ? "։" : ".");
}
