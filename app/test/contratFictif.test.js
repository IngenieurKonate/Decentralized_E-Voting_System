import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { ETAPE } from "../src/services/etapes";
import { exempleTetouan } from "../src/services/exempleTetouan";
import { verifierSaisie, versParametres } from "../src/services/formulaireElection";

// Chaque test repart d'un contrat neuf, sans l'attente qui imite la blockchain
let contrat;
beforeEach(async () => {
  vi.stubGlobal("setTimeout", (suite) => queueMicrotask(suite));
  vi.resetModules();
  contrat = await import("../src/services/contratFictif");
});

afterEach(() => vi.unstubAllGlobals());

// Numéros des élections d'exemple
const CREATION = 4;
const INSCRIPTIONS = 2;
const VALIDATION = 3;
const VOTE = 1;

test("une élection créée commence à zéro, avec le vote blanc ajouté", async () => {
  const { id, transaction } = await contrat.creerElection(versParametres(exempleTetouan()));
  expect(transaction).toMatch(/^0x[0-9a-f]{64}$/);
  expect(await contrat.lireElection(id)).toMatchObject({
    id: 7,
    etape: ETAPE.CREATION,
    candidats: ["Yassine A.", "Salma T.", "Omar B.", "Nadia K.", "Vote blanc"],
    nbCases: 5,
    nombreCles: 0,
    nombreInscrits: 0,
    admin: contrat.COMPTE_FICTIF,
  });
  expect(await contrat.listerElections()).toHaveLength(7);
});

test("le compte fictif est une adresse valide", () => {
  expect(verifierSaisie(exempleTetouan(), contrat.COMPTE_FICTIF, Date.now() / 1000)).toEqual({});
});

test.each([
  ["ouvrirInscriptions", CREATION, ETAPE.INSCRIPTIONS],
  ["fermerInscriptions", INSCRIPTIONS, ETAPE.VALIDATION],
  ["fermerVote", VOTE, ETAPE.DEPOUILLEMENT],
])("%s fait passer à l'étape suivante, une seule fois", async (action, id, etape) => {
  const prevenir = vi.fn();
  contrat.ecouter(prevenir);
  await contrat[action](id);
  expect((await contrat.lireElection(id)).etape).toBe(etape);
  expect(prevenir).toHaveBeenCalledTimes(1);
  await expect(contrat[action](id)).rejects.toThrow("MauvaiseEtape");
});

test("refuse une action à la mauvaise étape", async () => {
  await expect(contrat.fermerVote(VALIDATION)).rejects.toThrow("MauvaiseEtape");
});

test("refuse d'ouvrir les inscriptions sans toutes les clés", async () => {
  const { id } = await contrat.creerElection(versParametres(exempleTetouan()));
  await expect(contrat.ouvrirInscriptions(id)).rejects.toThrow("ClesManquantes");
});
