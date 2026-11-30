export type WorldBankIndicator = {
  id: string;
  label: string;
  unit: string;
};

export type WdiRecord = {
  countryCode: string;
  country: string;
  year: number;
  value: number;
  indicatorCode: string;
  indicator: string;
  unit: string;
};

export declare function mapWorldBankObservation(
  row: unknown,
  indicator: WorldBankIndicator
): WdiRecord | null;
