import { describe, expect, test } from "vitest";
import { actionsAdmin } from "../src/services/administration";
import { ETAPE } from "../src/services/etapes";

const raisons = (etape, nombreCles = 3) =>
  actionsAdmin({ etape, nombreCles, scrutateurs: ["a", "b", "c"] }).map((a) => a.raison);

describe("actionsAdmin", () => {
  test("une seule action est possible à la fois", () => {
    expect(raisons(ETAPE.CREATION)).toEqual([
      undefined,
      "Possible à l'étape Inscriptions",
      "Possible à l'étape Vote",
    ]);
    expect(raisons(ETAPE.INSCRIPTIONS)).toEqual(["Fait", undefined, "Possible à l'étape Vote"]);
    expect(raisons(ETAPE.VOTE)).toEqual(["Fait", "Fait", undefined]);
  });

  test("aucune action pendant la validation", () => {
    expect(raisons(ETAPE.VALIDATION)).toEqual(["Fait", "Fait", "Possible à l'étape Vote"]);
  });

  test.each([ETAPE.DEPOUILLEMENT, ETAPE.RESULTAT])("tout est fait à l'étape %i", (etape) => {
    expect(raisons(etape)).toEqual(["Fait", "Fait", "Fait"]);
  });

  test("les inscriptions attendent toutes les clés", () => {
    expect(raisons(ETAPE.CREATION, 2)[0]).toBe("Il manque la clé d'un scrutateur");
    expect(raisons(ETAPE.CREATION, 0)[0]).toBe("Il manque les clés de 3 scrutateurs");
  });
});
