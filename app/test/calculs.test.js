import { describe, expect, test } from "vitest";
import {
  calculerFeuille,
  calculerNullifier,
  chiffrerBulletin,
  creerSecret,
  encoderCnie,
  P,
} from "../src/services/calculs";

describe("encoderCnie", () => {
  test("retrouve l'exemple du contrat d'interface", () => {
    expect(encoderCnie("ab 123456")).toBe(4702375052605404470n);
    expect(encoderCnie("AB123456")).toBe(0x4142313233343536n);
  });

  test.each(["", "   ", "AB-123", "É123", "A".repeat(32)])("refuse « %s »", (texte) => {
    expect(() => encoderCnie(texte)).toThrow("CnieInvalide");
  });

  test("le plus long numéro accepté reste sous la limite des circuits", () => {
    expect(encoderCnie("Z".repeat(31))).toBeLessThan(P);
  });
});

test("chaque secret est différent et tient dans 31 octets", () => {
  const secrets = Array.from({ length: 100 }, creerSecret);
  expect(new Set(secrets).size).toBe(100);
  for (const secret of secrets) expect(secret).toBeLessThan(2n ** 248n);
});

test("la feuille change si la CNIE ou le code change", () => {
  expect(calculerFeuille(1n, 2n)).toBe(calculerFeuille(1n, 2n));
  expect(calculerFeuille(1n, 2n)).not.toBe(calculerFeuille(2n, 1n));
});

test("le nullifier est le même pour un électeur, mais change à chaque élection", () => {
  expect(calculerNullifier(5n, 1)).toBe(calculerNullifier(5n, 1));
  expect(calculerNullifier(5n, 1)).not.toBe(calculerNullifier(5n, 2));
});

test("le bulletin a 10 cases, dont une seule remplie", () => {
  expect(chiffrerBulletin(2)).toEqual([0, 0, 1, 0, 0, 0, 0, 0, 0, 0]);
});
