const ISO3_CODE_PATTERN = /^[A-Z0-9]{3}$/;

export function mapWorldBankObservation(row, indicator) {
  if (!row || typeof row !== "object" || Array.isArray(row)) return null;

  const item = row;
  const country = item.country && typeof item.country === "object" ? item.country : {};
  const indicatorInfo = item.indicator && typeof item.indicator === "object" ? item.indicator : {};
  // The World Bank observation's country.id is ISO2 (for example, "KE").
  // countryiso3code is the ISO3 key used by the dashboard (for example, "KEN").
  const countryCode = String(item.countryiso3code ?? country.id ?? "").trim().toUpperCase();
  const year = Number(item.date);
  const value = item.value;

  if (!ISO3_CODE_PATTERN.test(countryCode) || !Number.isInteger(year)) return null;
  if (typeof value !== "number" || !Number.isFinite(value)) return null;

  return {
    countryCode,
    country: String(country.value ?? countryCode),
    year,
    value,
    indicatorCode: String(indicatorInfo.id ?? indicator.id),
    indicator: String(indicatorInfo.value ?? indicator.label),
    unit: indicator.unit
  };
}
