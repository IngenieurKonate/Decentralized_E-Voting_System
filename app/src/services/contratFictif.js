// Imite les contrats, en mémoire, avec les mêmes règles et les mêmes erreurs
// (contrat_interface.md, partie 6.4). Tout revient au départ quand on recharge la page.
import { creerDonnees, ELECTIONS } from "./donneesFictives";
import { ETAPE } from "./etapes";

let elections = [...ELECTIONS];
const abonnes = new Set();

// Compte utilisé tant que MetaMask n'est pas branché
export const COMPTE_FICTIF = "0x00000000000000000000000000000000000AD314";

const attente = () => new Promise((fin) => setTimeout(fin, 900));
const transaction = () =>
  "0x" + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

function enregistrer(suivantes) {
  elections = suivantes;
  abonnes.forEach((prevenir) => prevenir());
  return transaction();
}

// `prevenir` est appelée à chaque changement. Renvoie la fonction pour se désabonner.
export function ecouter(prevenir) {
  abonnes.add(prevenir);
  return () => abonnes.delete(prevenir);
}

export async function listerElections() {
  return elections;
}

export async function lireElection(id) {
  const election = elections.find((e) => String(e.id) === String(id));
  if (!election) throw new Error("ElectionInconnue");
  return election;
}

export async function creerElection(parametres) {
  await attente();
  const id = elections.length + 1;
  const election = { ...creerDonnees(id, parametres), admin: COMPTE_FICTIF };
  return { id, transaction: enregistrer([...elections, election]) };
}

// Passe de l'étape `avant` à la suivante, si l'élection est bien à cette étape
async function avancer(id, avant, verifier) {
  await attente();
  const election = await lireElection(id);
  if (election.etape !== avant) throw new Error("MauvaiseEtape");
  verifier?.(election);
  const suivante = { ...election, etape: avant + 1 };
  return { transaction: enregistrer(elections.map((e) => (e === election ? suivante : e))) };
}

export const ouvrirInscriptions = (id) =>
  avancer(id, ETAPE.CREATION, (e) => {
    if (e.nombreCles < e.scrutateurs.length) throw new Error("ClesManquantes");
  });

export const fermerInscriptions = (id) => avancer(id, ETAPE.INSCRIPTIONS);

export const fermerVote = (id) => avancer(id, ETAPE.VOTE);
