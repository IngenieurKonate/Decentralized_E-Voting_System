// Fichiers gardés par l'électeur et le scrutateur (contrat_interface.md, partie 9).
// Ils ne quittent jamais l'ordinateur : le site les crée et les lit sans les envoyer.
import { getAddress } from "ethers";

const VERSION = 1;

// `champ` est le nom de la valeur secrète dans le fichier
export const SECRET = { prefixe: "votons-secret", champ: "secret" };
export const CLE = { prefixe: "votons-cle", champ: "sk" };

export const nomFichier = (type, election) => `${type.prefixe}-${election.id}.json`;

export const contenuFichier = (type, election, valeur) =>
  JSON.stringify(
    {
      version: VERSION,
      election: election.adresse,
      idElection: String(election.id),
      [type.champ]: String(valeur),
    },
    null,
    2,
  );

// Renvoie la valeur secrète, ou lance une erreur si le fichier n'est pas le bon
export function lireFichier(type, election, texte) {
  let contenu;
  try {
    contenu = JSON.parse(texte);
  } catch {
    throw new Error("FichierInvalide");
  }
  const valeur = contenu?.[type.champ];
  if (contenu?.version !== VERSION || typeof valeur !== "string" || !/^\d{1,78}$/.test(valeur))
    throw new Error("FichierInvalide");
  if (contenu.idElection !== String(election.id) || !memeAdresse(contenu.election, election.adresse))
    throw new Error("FichierAutreElection");
  return BigInt(valeur);
}

function memeAdresse(a, b) {
  try {
    return getAddress(a) === getAddress(b);
  } catch {
    return false;
  }
}

export function telecharger(nom, contenu) {
  const url = URL.createObjectURL(new Blob([contenu], { type: "application/json" }));
  const lien = document.createElement("a");
  lien.href = url;
  lien.download = nom;
  lien.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
