import { describe, expect, it } from "vitest";
import { capacitorKinds, convertCapacitance, decodeCapacitorMarking } from "./capacitors";

describe("capacitor type explanations", () => {
  it("provides a working principle and visual-model note for all five primary families", () => {
    expect(capacitorKinds).toHaveLength(5);
    for (const kind of capacitorKinds) {
      expect(kind.name.trim()).not.toBe("");
      expect(kind.english.trim()).not.toBe("");
      expect(kind.workingPrinciple.length).toBeGreaterThan(20);
      expect(kind.modelNote.length).toBeGreaterThan(20);
    }
  });

  it("combines ceramic into one family while preserving C0G and X7R distinctions", () => {
    const ceramicKinds = capacitorKinds.filter((kind) => kind.id === "ceramic");
    expect(ceramicKinds).toHaveLength(1);
    expect(ceramicKinds[0].name).toBe("مكثف سيراميك");
    expect(ceramicKinds[0].english).toBe("Ceramic Capacitor");
    expect(ceramicKinds[0].subtypes?.map(({ id }) => id)).toEqual(["c0g", "x7r"]);
    expect(ceramicKinds[0].subtypes?.[0].english).toContain("C0G / NP0");
    expect(ceramicKinds[0].subtypes?.[1].english).toContain("X7R");
    expect(ceramicKinds[0].subtypes?.[1].summary).toContain("±15%");
    expect(ceramicKinds[0].caution).toContain("لا تستبدل C0G بـ X7R");
  });
});

describe("capacitor marking decoder", () => {
  it("decodes 104K as 100 nF with common 10% tolerance", () => {
    expect(decodeCapacitorMarking("104K")).toEqual({
      picoFarads: 100_000,
      microFarads: 0.1,
      tolerance: "±10%",
    });
  });

  it("accepts Arabic-Indic digits and ignores surrounding whitespace", () => {
    expect(decodeCapacitorMarking(" ١٠٤ ")?.picoFarads).toBe(100_000);
  });

  it("rejects incomplete, malformed, and zero markings", () => {
    expect(decodeCapacitorMarking("10")).toBeNull();
    expect(decodeCapacitorMarking("1O4K")).toBeNull();
    expect(decodeCapacitorMarking("000")).toBeNull();
  });
});

describe("capacitance conversion", () => {
  it("converts microfarads to nanofarads", () => {
    expect(convertCapacitance(0.1, "µF", "nF")).toBe(100);
  });

  it("converts pico farads to microfarads", () => {
    expect(convertCapacitance(100_000, "pF", "µF")).toBe(0.1);
  });

  it("rejects an unknown unit or negative input", () => {
    expect(convertCapacitance(1, "unknown", "F")).toBeNull();
    expect(convertCapacitance(-1, "µF", "nF")).toBeNull();
  });
});
