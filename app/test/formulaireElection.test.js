import { describe, expect, test } from "vitest";
import { exempleTetouan } from "../src/services/exempleTetouan";
import {
  enSecondes,
  SAISIE_VIDE,
  verifierSaisie,
  versParametres,
} from "../src/services/formulaireElection";

const ADMIN = "0x" + "9".repeat(40);
const MAINTENANT = enSecondes("2026-12-19T12:00");

// Saisie correcte, que chaque test modifie un peu
const saisie = (changements) => ({
  ...exempleTetouan(),
  debutVote: "2026-12-21T08:00",
  finVote: "2026-12-21T18:30",
  ...changements,
});
const verifier = (changements) => verifierSaisie(saisie(changements), ADMIN, MAINTENANT);

test("une saisie correcte n'a aucune erreur", () => {
  expect(verifier()).toEqual({});
});

test("l'exemple de Tétouan est accepté aujourd'hui", () => {
  expect(verifierSaisie(exempleTetouan(), ADMIN, Date.now() / 1000)).toEqual({});
});

test("un formulaire vide signale chacun de ses 12 champs", () => {
  expect(Object.keys(verifierSaisie(SAISIE_VIDE, ADMIN, MAINTENANT))).toHaveLength(12);
});

describe("nom et candidats", () => {
  test("refuse un nom fait d'espaces", () => {
    expect(verifier({ nom: "   " })).toHaveProperty("nom");
  });

  test("refuse un candidat vide", () => {
    expect(verifier({ candidats: ["Salma T.", " "] })).toEqual({
      "candidats.1": "Écrivez un nom",
    });
  });

  test("refuse deux fois le même nom, même avec d'autres majuscules ou espaces", () => {
    expect(verifier({ candidats: ["Salma T.", " salma  t. "] })).toEqual({
      "candidats.1": "Ce nom est déjà dans la liste",
    });
  });

  test("refuse « Vote blanc », que le contrat ajoute tout seul", () => {
    expect(verifier({ candidats: ["Salma T.", "vote blanc"] })).toHaveProperty(["candidats.1"]);
  });
});

describe("dates", () => {
  test.each([
    ["avant le début", "2026-12-21T07:59"],
    ["égale au début", "2026-12-21T08:00"],
  ])("refuse une fin %s", (_, finVote) => {
    expect(verifier({ finVote })).toEqual({ finVote: "La fin doit être après le début" });
  });

  test("refuse une fin déjà passée", () => {
    expect(verifier({ debutVote: "2026-12-18T08:00", finVote: "2026-12-19T12:00" })).toEqual({
      finVote: "Cette date est déjà passée",
    });
  });

  test("refuse une date vide", () => {
    expect(Object.keys(verifier({ debutVote: "", finVote: "" }))).toEqual(["debutVote", "finVote"]);
  });
});

describe("adresses", () => {
  test.each([
    ["trop courte", "0x1234"],
    ["sans 0x", "a".repeat(40)],
    ["avec une lettre interdite", "0x" + "g".repeat(40)],
    ["avec une majuscule modifiée", "0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAeD".replace("5aA", "5AA")],
    ["nulle", "0x" + "0".repeat(40)],
  ])("refuse une adresse %s", (_, agent) => {
    expect(verifier({ agent })).toEqual({ agent: "Cette adresse n'est pas valide" });
  });

  test("refuse un compte qui a déjà un autre rôle, même écrit en minuscules", () => {
    const agent = "0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed";
    const scrutateurs = [agent.toLowerCase()];
    expect(verifier({ agent, scrutateurs })).toEqual({
      "scrutateurs.0": "Cette adresse a déjà un autre rôle",
    });
  });

  test("refuse l'adresse de l'admin comme officiel", () => {
    expect(verifier({ agent: ADMIN })).toHaveProperty("agent");
  });
});

describe("versParametres", () => {
  test("enlève les espaces et convertit les dates en secondes", () => {
    const p = versParametres(saisie({ nom: " Test ", candidats: [" A ", "B"] }));
    expect(p.nom).toBe("Test");
    expect(p.candidats).toEqual(["A", "B"]);
    expect(p.finVote - p.debutVote).toBe(10.5 * 3600);
  });

  test("donne exactement les champs de la structure du contrat", () => {
    expect(Object.keys(versParametres(saisie())).sort()).toEqual(
      ["nom", "candidats", "agent", "responsables", "scrutateurs", "debutVote", "finVote"].sort(),
    );
  });
});
