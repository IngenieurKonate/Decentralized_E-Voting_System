// Seul point d'accès aux élections pour les pages.
// Aujourd'hui : fausses données. Plus tard : lectures du contrat, sans changer les pages.
import { useEffect, useState } from "react";
import { ELECTIONS } from "./donneesFictives";

export const DONNEES_FICTIVES = true;

export async function listerElections() {
  return ELECTIONS;
}

export async function lireElection(id) {
  const election = ELECTIONS.find((e) => String(e.id) === String(id));
  if (!election) throw new Error("ElectionInconnue");
  return election;
}

// Lance une lecture et suit son état : { donnees, erreur }, tous deux vides pendant l'attente.
function useLecture(lire, cle) {
  const [etat, setEtat] = useState({ cle });

  useEffect(() => {
    let actif = true;
    lire().then(
      (donnees) => actif && setEtat({ cle, donnees }),
      (erreur) => actif && setEtat({ cle, erreur: erreur.message }),
    );
    return () => {
      actif = false;
    };
    // `cle` suffit à savoir s'il faut relire
  }, [cle]);

  // Pendant un changement d'élection, on n'affiche pas l'ancienne
  return etat.cle === cle ? etat : {};
}

export const useElections = () => useLecture(listerElections, "toutes");
export const useElection = (id) => useLecture(() => lireElection(id), id);
