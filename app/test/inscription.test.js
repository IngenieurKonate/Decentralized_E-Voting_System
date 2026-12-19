import { describe, expect, test } from "vitest";
import { empreinteSecret, P } from "../src/services/calculs";
import { estInscrit, feuilleAgent, feuilleElecteur, lireCode } from "../src/services/inscription";
import { blocageDates } from "../src/services/vote";

const SECRET = 123456789n;
const CODE = String(empreinteSecret(SECRET));

test("l'agent et l'électeur calculent la même empreinte, chacun de son côté", () => {
  expect(feuilleAgent("ab 123456", ` ${CODE} `)).toBe(feuilleElecteur("AB123456", SECRET));
});

test("estInscrit demande le bon numéro et le bon secret", () => {
  const election = { feuilles: ["1", String(feuilleAgent("AB123456", CODE))] };
  expect(estInscrit(election, "ab123456", SECRET)).toBe(true);
  expect(estInscrit(election, "AB123457", SECRET)).toBe(false);
  expect(estInscrit(election, "AB123456", SECRET + 1n)).toBe(false);
});

describe("lireCode", () => {
  test("accepte un code collé avec des espaces ou des retours à la ligne", () => {
    expect(lireCode(" 12 3\n")).toBe(123n);
  });

  test.each(["", "0", "12a", "-5", "1.5", String(P)])("refuse « %s »", (texte) => {
    expect(() => lireCode(texte)).toThrow("CodeInvalide");
  });
});

test("blocageDates : début compris, fin non comprise", () => {
  const election = { debutVote: 100, finVote: 200 };
  expect([99, 100, 199, 200].map((t) => blocageDates(election, t))).toEqual([
    "avant",
    undefined,
    undefined,
    "apres",
  ]);
});
