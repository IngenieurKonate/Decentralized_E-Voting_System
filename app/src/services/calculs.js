// Calculs communs, avec les noms du contrat d'interface (partie 7).
//
// ATTENTION, version provisoire : `empreinte` utilise SHA-256 et non Poseidon, et les votes ne
// sont PAS chiffrés. Ce fichier sera remplacé par `shared/crypto/` quand il sera prêt.
// Seuls `encoderCnie` et `creerSecret` suivent déjà exactement le document.
import { sha256, toUtf8Bytes } from "ethers";

// Limite des nombres donnés à un circuit
export const P = 21888242871839275222246405745257275088548364400416034343698204186575808495617n;
const MAX_CASES = 10;
const OCTETS_MAX = 31; // au-delà, le nombre pourrait dépasser P

const empreinte = (...nombres) => BigInt(sha256(toUtf8Bytes(nombres.join("|")))) % P;

function nombreAleatoire() {
  const octets = crypto.getRandomValues(new Uint8Array(OCTETS_MAX));
  return octets.reduce((total, octet) => (total << 8n) | BigInt(octet), 0n);
}

// "ab 123456" -> AB123456 -> 0x4142313233343536 -> 4702375052605404470n
export function encoderCnie(texte) {
  const numero = texte.replace(/\s/g, "").toUpperCase();
  if (!/^[A-Z0-9]+$/.test(numero) || numero.length > OCTETS_MAX) throw new Error("CnieInvalide");
  return [...numero].reduce((total, lettre) => (total << 8n) | BigInt(lettre.charCodeAt(0)), 0n);
}

export const creerSecret = () => nombreAleatoire();

export const empreinteSecret = (secret) => empreinte("secret", secret);

export const calculerFeuille = (cnie, code) => empreinte("feuille", empreinte("cnie", cnie), code);

export const calculerNullifier = (secret, idElection) => empreinte("nullifier", secret, idElection);

// Retrouve la clé publique à partir de la clé secrète
export const clePublique = (sk) => [empreinte("x", sk), empreinte("y", sk)];

export function creerCleScrutateur() {
  const sk = nombreAleatoire() + 1n;
  return { sk, pk: clePublique(sk) };
}

// Provisoire : le bulletin contient les choix en clair, 1 pour la case choisie et 0 ailleurs
export const chiffrerBulletin = (numeroCase) =>
  Array.from({ length: MAX_CASES }, (_, i) => (i === numeroCase ? 1 : 0));
