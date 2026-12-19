// Fausses élections, une par étape, pour construire le site sans attendre les contrats.
// Les noms des champs sont ceux des lectures du contrat (contrat_interface.md, partie 6.5).
import { ETAPE } from "./etapes";

const JOUR = 24 * 60 * 60;
const maintenant = Math.floor(Date.now() / 1000);
const dansJours = (n) => maintenant + n * JOUR;

// Adresse inventée, toujours la même pour un même numéro
const adresse = (n) => "0x" + n.toString(16).padStart(40, "0");

// Complète une élection avec les valeurs de départ du contrat
export function creerDonnees(id, champs) {
  const candidats = [...champs.candidats, "Vote blanc"];
  return {
    id,
    adresse: adresse(id * 100),
    admin: adresse(id * 100 + 1),
    agent: adresse(id * 100 + 2),
    responsables: [3, 4, 5].map((n) => adresse(id * 100 + n)),
    scrutateurs: [6, 7, 8].map((n) => adresse(id * 100 + n)),
    etape: ETAPE.CREATION,
    nombreCles: 0, // clés déjà publiées par les scrutateurs
    nombreInscrits: 0,
    nombreValidations: 0,
    nombreVotes: 0,
    resultat: null,
    ...champs,
    candidats,
    nbCases: candidats.length,
  };
}

export const ELECTIONS = [
  creerDonnees(1, {
    nom: "Élection du maire de Tétouan",
    candidats: ["Yassine A.", "Salma T.", "Omar B.", "Nadia K."],
    etape: ETAPE.VOTE,
    nombreCles: 3,
    debutVote: dansJours(-1),
    finVote: dansJours(2),
    nombreInscrits: 20,
    nombreValidations: 2,
    nombreVotes: 17,
  }),
  creerDonnees(2, {
    nom: "Bureau du club de robotique",
    candidats: ["Équipe Atlas", "Équipe Rif"],
    etape: ETAPE.INSCRIPTIONS,
    nombreCles: 3,
    debutVote: dansJours(4),
    finVote: dansJours(6),
    nombreInscrits: 8,
  }),
  creerDonnees(3, {
    nom: "Délégué de la promotion",
    candidats: ["Imane R.", "Hamza L.", "Sara M."],
    etape: ETAPE.VALIDATION,
    nombreCles: 3,
    debutVote: dansJours(1),
    finVote: dansJours(3),
    nombreInscrits: 34,
    nombreValidations: 1,
  }),
  creerDonnees(4, {
    nom: "Conseil de la coopérative",
    candidats: ["Karim D.", "Leïla F."],
    etape: ETAPE.CREATION,
    nombreCles: 3,
    debutVote: dansJours(10),
    finVote: dansJours(12),
  }),
  creerDonnees(5, {
    nom: "Présidence de l'association sportive",
    candidats: ["Anas G.", "Meryem H."],
    etape: ETAPE.DEPOUILLEMENT,
    nombreCles: 3,
    debutVote: dansJours(-5),
    finVote: dansJours(-1),
    nombreInscrits: 42,
    nombreValidations: 2,
    nombreVotes: 36,
  }),
  creerDonnees(6, {
    nom: "Représentants du personnel",
    candidats: ["Yassine A.", "Salma T.", "Omar B.", "Nadia K."],
    etape: ETAPE.RESULTAT,
    nombreCles: 3,
    debutVote: dansJours(-12),
    finVote: dansJours(-9),
    nombreInscrits: 20,
    nombreValidations: 2,
    nombreVotes: 20,
    resultat: [6, 9, 2, 2, 1],
  }),
];
