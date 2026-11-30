import assert from "node:assert/strict";
import test from "node:test";
import { mapWorldBankObservation } from "../lib/wdi-records.mjs";

const indicator = {
  id: "NY.GDP.MKTP.CD",
  label: "GDP (current US$)",
  unit: "Current US dollars"
};

test("maps World Bank ISO2 country.id to the ISO3 countryiso3code", () => {
  const record = mapWorldBankObservation({
    country: { id: "KE", value: "Kenya" },
    countryiso3code: "KEN",
    date: "2025",
    value: 136000000000,
    indicator: { id: indicator.id, value: indicator.label }
  }, indicator);

  assert.equal(record?.countryCode, "KEN");
  assert.equal(record?.country, "Kenya");
  assert.equal(record?.year, 2025);
  assert.equal(record?.value, 136000000000);
});

test("retains a three-character aggregate code when the ISO3 field is absent", () => {
  const record = mapWorldBankObservation({
    country: { id: "WLD", value: "World" },
    date: "2024",
    value: 110000000000000
  }, indicator);

  assert.equal(record?.countryCode, "WLD");
});

test("omits missing, non-finite, or malformed observations", () => {
  assert.equal(mapWorldBankObservation({
    country: { id: "KE", value: "Kenya" },
    countryiso3code: "KEN",
    date: "2025",
    value: null
  }, indicator), null);

  assert.equal(mapWorldBankObservation({
    country: { id: "KE", value: "Kenya" },
    countryiso3code: "KE",
    date: "2025",
    value: 1
  }, indicator), null);

  assert.equal(mapWorldBankObservation({
    country: { id: "KE", value: "Kenya" },
    countryiso3code: "KEN",
    date: "not-a-year",
    value: 1
  }, indicator), null);
});
