import { describe, expect, it } from "vitest";
import { services } from "./services";

describe("bilingual service catalogue", () => {
  it("contains the nine services defined in the project brief", () => {
    expect(services).toHaveLength(9);
  });

  it("uses unique stable service identifiers", () => {
    const ids = services.map((service) => service.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("provides Finnish and English titles and descriptions for every service", () => {
    for (const service of services) {
      expect(service.title.fi.trim()).not.toBe("");
      expect(service.title.en.trim()).not.toBe("");
      expect(service.description.fi.trim()).not.toBe("");
      expect(service.description.en.trim()).not.toBe("");
    }
  });

  it("keeps all preliminary prices present", () => {
    for (const service of services) {
      expect(service.price.trim()).not.toBe("");
    }
  });
});
