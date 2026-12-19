// Les pages d'une élection. `chemin` est la fin de l'adresse : /elections/1/agent
export const PUBLIC = [
  {
    chemin: "electeur",
    nom: "Je suis électeur",
    description: "S'inscrire, vérifier son inscription, puis voter.",
  },
  {
    chemin: "resultat",
    nom: "Résultat",
    description: "Voir le résultat et vérifier le comptage.",
  },
];

// Adresses qui ont ce rôle dans l'élection
export const comptesDuRole = (election, chemin) =>
  ({
    admin: [election.admin],
    agent: [election.agent],
    responsable: election.responsables,
    scrutateur: election.scrutateurs,
  })[chemin];

export const OFFICIELS = [
  {
    chemin: "admin",
    nom: "Administrateur",
    description: "Faire avancer l'élection.",
  },
  {
    chemin: "agent",
    nom: "Agent",
    description: "Inscrire les électeurs.",
  },
  {
    chemin: "responsable",
    nom: "Responsable",
    description: "Valider la liste des inscrits.",
  },
  {
    chemin: "scrutateur",
    nom: "Scrutateur",
    description: "Créer sa clé, puis ouvrir le total.",
  },
];
