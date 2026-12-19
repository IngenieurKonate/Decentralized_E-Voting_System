// Fausses élections, une par étape, pour construire le site sans attendre les contrats.
// Les noms des champs sont ceux des lectures du contrat (contrat_interface.md, partie 6.5).
import { calculerFeuille, clePublique, empreinteSecret, encoderCnie } from "./calculs";
import { ETAPE } from "./etapes";

const JOUR = 24 * 60 * 60;
const maintenant = Math.floor(Date.now() / 1000);
const dansJours = (n) => maintenant + n * JOUR;

// Adresse inventée, toujours la même pour un même numéro
const adresse = (n) => "0x" + n.toString(16).padStart(40, "0");

// Awa, l'électrice d'exemple. Elle est déjà inscrite aux élections 1 et 3.
export const AWA = { cnie: "AB123456", secret: 20261219n };
export const FEUILLE_AWA = String(
  calculerFeuille(encoderCnie(AWA.cnie), empreinteSecret(AWA.secret)),
);

// Clé secrète des scrutateurs d'exemple, calculée à partir de leur adresse
export const cleExemple = (scrutateur) => BigInt(scrutateur);

// Les compteurs se déduisent des listes : on les recalcule à chaque changement
export function completer(election) {
  return {
    ...election,
    nombreCles: Object.keys(election.cles).length,
    nombreInscrits: election.feuilles.length,
    nombreValidations: election.valides.length,
    nombreVotes: election.totaux.reduce((a, b) => a + b, 0),
  };
}

// Complète une élection avec les valeurs de départ du contrat
export function creerDonnees(id, champs) {
  const candidats = [...champs.candidats, "Vote blanc"];
  return completer({
    id,
    adresse: adresse(id * 100),
    admin: adresse(id * 100 + 1),
    agent: adresse(id * 100 + 2),
    responsables: [3, 4, 5].map((n) => adresse(id * 100 + n)),
    scrutateurs: [6, 7, 8].map((n) => adresse(id * 100 + n)),
    etape: ETAPE.CREATION,
    cles: {}, // adresse du scrutateur -> clé publique
    feuilles: [], // empreintes des inscrits
    valides: [], // responsables qui ont validé la liste
    nullifiers: [], // jetons des électeurs qui ont voté
    parts: [], // scrutateurs qui ont envoyé leur part
    resultat: null,
    ...champs,
    candidats,
    nbCases: candidats.length,
    // Voix par case. Le vrai contrat ne connaît que des totaux chiffrés : ne jamais les afficher.
    totaux: champs.totaux ?? candidats.map(() => 0),
  });
}

function creerExemple(id, { inscrits = 0, avecAwa, validations = 0, ...champs }) {
  const modele = creerDonnees(id, champs);
  const feuilles = Array.from({ length: inscrits }, (_, i) =>
    String(calculerFeuille(id, BigInt(i))),
  );
  if (avecAwa) feuilles[inscrits - 1] = FEUILLE_AWA;
  return completer({
    ...modele,
    cles: Object.fromEntries(
      modele.scrutateurs.map((s) => [s, clePublique(cleExemple(s)).map(String)]),
    ),
    feuilles,
    valides: modele.responsables.slice(0, validations),
  });
}

export const creerElectionsFictives = () => [
  creerExemple(1, {
    nom: "Élection du maire de Tétouan",
    candidats: ["Yassine A.", "Salma T.", "Omar B.", "Nadia K."],
    etape: ETAPE.VOTE,
    debutVote: dansJours(-1),
    finVote: dansJours(2),
    inscrits: 20,
    avecAwa: true,
    validations: 2,
    totaux: [5, 7, 2, 2, 1],
  }),
  creerExemple(2, {
    nom: "Bureau du club de robotique",
    candidats: ["Équipe Atlas", "Équipe Rif"],
    etape: ETAPE.INSCRIPTIONS,
    debutVote: dansJours(4),
    finVote: dansJours(6),
    inscrits: 8,
  }),
  creerExemple(3, {
    nom: "Délégué de la promotion",
    candidats: ["Imane R.", "Hamza L.", "Sara M."],
    etape: ETAPE.VALIDATION,
    debutVote: dansJours(-1),
    finVote: dansJours(3),
    inscrits: 34,
    avecAwa: true,
    validations: 1,
  }),
  creerExemple(4, {
    nom: "Conseil de la coopérative",
    candidats: ["Karim D.", "Leïla F."],
    etape: ETAPE.CREATION,
    debutVote: dansJours(10),
    finVote: dansJours(12),
  }),
  creerExemple(5, {
    nom: "Présidence de l'association sportive",
    candidats: ["Anas G.", "Meryem H."],
    etape: ETAPE.DEPOUILLEMENT,
    debutVote: dansJours(-5),
    finVote: dansJours(-1),
    inscrits: 42,
    validations: 2,
    totaux: [17, 17, 2],
  }),
  creerExemple(6, {
    nom: "Représentants du personnel",
    candidats: ["Yassine A.", "Salma T.", "Omar B.", "Nadia K."],
    etape: ETAPE.RESULTAT,
    debutVote: dansJours(-12),
    finVote: dansJours(-9),
    inscrits: 20,
    validations: 2,
    totaux: [6, 9, 2, 2, 1],
    resultat: [6, 9, 2, 2, 1],
  }),
];
