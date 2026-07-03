export function getCountryFlag(countryCode: string): string {
  const normalized = countryCode.trim().toUpperCase();
  const overrides: Record<string, string> = {
    UK: "🇬🇧",
    GB: "🇬🇧",
  };

  if (overrides[normalized]) {
    return overrides[normalized];
  }

  if (!/^[A-Z]{2}$/.test(normalized)) {
    return "🏁";
  }

  return String.fromCodePoint(...normalized.split("").map((char) => 127397 + char.charCodeAt(0)));
}
