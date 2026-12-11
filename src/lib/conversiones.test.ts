import { describe, expect, it } from "vitest";
import { convertir, formatear, parsearNumero } from "./conversiones";

describe("length", () => {
  it("converts kilometres to metres", () => {
    expect(convertir("longitud", 1, "km", "m")).toBe(1000);
  });

  it("uses the exact international mile and inch", () => {
    expect(convertir("longitud", 1, "mi", "km")).toBeCloseTo(1.609344, 9);
    expect(convertir("longitud", 1, "in", "cm")).toBeCloseTo(2.54, 9);
  });

  it("returns the original value after a round trip", () => {
    const ida = convertir("longitud", 123.45, "ft", "mm");
    expect(convertir("longitud", ida, "mm", "ft")).toBeCloseTo(123.45, 9);
  });
});

describe("weight", () => {
  it("uses the exact international pound", () => {
    expect(convertir("peso", 1, "lb", "kg")).toBeCloseTo(0.45359237, 12);
  });
});

describe("volume", () => {
  it("converts US gallons to litres", () => {
    expect(convertir("volumen", 1, "gal", "l")).toBeCloseTo(3.785411784, 9);
  });
});

describe("temperature", () => {
  it("converts boiling water from Celsius to Fahrenheit", () => {
    expect(convertir("temperatura", 100, "c", "f")).toBeCloseTo(212, 9);
  });

  it("maps absolute zero to 0 K", () => {
    expect(convertir("temperatura", -273.15, "c", "k")).toBeCloseTo(0, 9);
  });

  it("rejects values below absolute zero", () => {
    expect(() => convertir("temperatura", -500, "c", "f")).toThrow("cero absoluto");
  });

  it("converts Fahrenheit and Kelvin back to Celsius", () => {
    expect(convertir("temperatura", 32, "f", "c")).toBeCloseTo(0, 9);
    expect(convertir("temperatura", 0, "k", "c")).toBeCloseTo(-273.15, 9);
  });
});

describe("invalid input", () => {
  it("rejects non-finite values", () => {
    expect(() => convertir("longitud", Number.NaN, "m", "km")).toThrow();
  });

  it("rejects unknown units", () => {
    expect(() => convertir("peso", 1, "stone", "kg")).toThrow("Unidad desconocida");
  });
});

describe("formatear", () => {
  it("uses Spanish number format with up to 6 decimals", () => {
    expect(formatear(1234.5678912)).toBe("1234,567891");
  });
});

describe("parsearNumero", () => {
  it("accepts a dot or a comma as the decimal separator", () => {
    expect(parsearNumero("2.5")).toBe(2.5);
    expect(parsearNumero("2,5")).toBe(2.5);
  });

  it("accepts Spanish thousands separators", () => {
    expect(parsearNumero("1.000,5")).toBe(1000.5);
  });

  it("returns NaN for empty or invalid text", () => {
    expect(parsearNumero("  ")).toBeNaN();
    expect(parsearNumero("abc")).toBeNaN();
  });
});