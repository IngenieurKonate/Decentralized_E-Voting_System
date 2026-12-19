import { ETAPE, NOMS_ETAPES } from "./etapes";

// Les 3 actions de l'admin, dans l'ordre. `nom` est celui de la fonction du contrat.
const ACTIONS = [
  { nom: "ouvrirInscriptions", titre: "Ouvrir les inscriptions", etape: ETAPE.CREATION },
  { nom: "fermerInscriptions", titre: "Fermer les inscriptions", etape: ETAPE.INSCRIPTIONS },
  { nom: "fermerVote", titre: "Fermer le vote", etape: ETAPE.VOTE },
];

// Ajoute à chaque action la raison qui la bloque. Sans raison, elle est possible.
export function actionsAdmin(election) {
  return ACTIONS.map((action) => ({ ...action, raison: raisonBlocage(action, election) }));
}

function raisonBlocage(action, election) {
  if (election.etape > action.etape) return "Fait";
  if (election.etape < action.etape) return `Possible à l'étape ${NOMS_ETAPES[action.etape]}`;

  const manquantes = election.scrutateurs.length - election.nombreCles;
  if (action.nom === "ouvrirInscriptions" && manquantes > 0) {
    return manquantes === 1
      ? "Il manque la clé d'un scrutateur"
      : `Il manque les clés de ${manquantes} scrutateurs`;
  }
  return undefined;
}
