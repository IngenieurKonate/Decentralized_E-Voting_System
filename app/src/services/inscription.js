import { calculerFeuille, empreinteSecret, encoderCnie, P } from "./calculs";

// Le code d'inscription est l'empreinte du secret, écrite en chiffres
export function lireCode(texte) {
  const code = texte.replace(/\s/g, "");
  if (!/^\d{1,78}$/.test(code) || BigInt(code) === 0n || BigInt(code) >= P)
    throw new Error("CodeInvalide");
  return BigInt(code);
}

// Empreinte calculée par l'agent, qui ne connaît que le code
export const feuilleAgent = (cnie, code) => calculerFeuille(encoderCnie(cnie), lireCode(code));

// Empreinte calculée par l'électeur, qui connaît son secret
export const feuilleElecteur = (cnie, secret) =>
  calculerFeuille(encoderCnie(cnie), empreinteSecret(secret));

export const estInscrit = (election, cnie, secret) =>
  election.feuilles.includes(String(feuilleElecteur(cnie, secret)));
