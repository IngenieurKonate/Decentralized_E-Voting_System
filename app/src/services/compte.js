// Compte qui signe les actions. Aujourd'hui : choisi dans une liste. Plus tard : MetaMask.
import { useSyncExternalStore } from "react";

let compte = null;
const abonnes = new Set();

export const compteActif = () => compte;

export function utiliserCompte(adresse) {
  compte = adresse;
  abonnes.forEach((prevenir) => prevenir());
}

function ecouter(prevenir) {
  abonnes.add(prevenir);
  return () => abonnes.delete(prevenir);
}

export const useCompte = () => useSyncExternalStore(ecouter, compteActif);
