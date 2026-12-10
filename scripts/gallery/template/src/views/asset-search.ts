type SearchableAsset = {
  label: string;
  english?: string;
  route: string;
  keywords?: readonly string[];
  description?: string;
};

export function assetSearchScore(asset: SearchableAsset, terms: readonly string[]) {
  const names = [asset.label, asset.english, asset.route].join(" ").toLowerCase();
  const keywords = (asset.keywords ?? []).map(value => value.toLowerCase());
  const description = (asset.description ?? "").toLowerCase();
  const phrase = terms.join(" ");
  if (!phrase) return 0;
  if (asset.label.toLowerCase() === phrase || asset.english?.toLowerCase() === phrase) return 4;
  if (keywords.includes(phrase)) return 3;
  if (terms.every(term => names.includes(term))) return 2;
  const searchable = [names, ...keywords, description].join(" ");
  return terms.every(term => searchable.includes(term)) ? 1 : 0;
}
