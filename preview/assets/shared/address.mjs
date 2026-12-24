export function expandIpv6(value) {
  const text = String(value).toLowerCase();
  if (!text || /[^0-9a-f:]/.test(text) || text.split("::").length > 2) return null;
  const compressed = text.includes("::");
  const [leftText, rightText = ""] = text.split("::");
  const left = leftText ? leftText.split(":") : [];
  const right = rightText ? rightText.split(":") : [];
  if (![...left,...right].every(part => /^[0-9a-f]{1,4}$/.test(part))) return null;
  if (compressed) {
    const missing = 8-left.length-right.length;
    return missing > 0 ? [...left,...Array(missing).fill("0"),...right] : null;
  }
  return left.length === 8 ? left : null;
}
export function segmentsFromValue(value, cfg) {
  const text = String(value ?? "");
  if (cfg.count === 8 && cfg.sep === ":") {
    const expanded = expandIpv6(text);
    if (expanded) return expanded;
  }
  const parts = (cfg.count === 6 ? text.replace(/:/g,"-") : text).split(cfg.sep);
  return Array.from({ length:cfg.count },(_,index) => parts[index] ?? "");
}
export function isValidAddress(value, type = "ipv4") {
  const text = String(value ?? "");
  if (type === "ipv6") return expandIpv6(text) !== null;
  if (type === "mac") return /^[0-9a-f]{2}(?:[:-][0-9a-f]{2}){5}$/i.test(text);
  const parts = text.split(".");
  return parts.length === 4 && parts.every(part => /^\d{1,3}$/.test(part) && Number(part) <= 255);
}
