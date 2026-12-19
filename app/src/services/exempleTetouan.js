// Remplit le formulaire avec l'élection de la démo, pour tester vite. Adresses inventées.
const adresse = (n) => "0x" + String(n).repeat(40);

// Date locale au format du champ : "2026-12-21T18:30"
function dansJours(jours, heure) {
  const date = new Date();
  date.setDate(date.getDate() + jours);
  const deux = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${deux(date.getMonth() + 1)}-${deux(date.getDate())}T${heure}`;
}

export const exempleTetouan = () => ({
  nom: "Élection municipale de la commune de Tétouan",
  candidats: ["Yassine A.", "Salma T.", "Omar B.", "Nadia K."],
  debutVote: dansJours(1, "08:00"),
  finVote: dansJours(2, "18:00"),
  agent: adresse(1),
  responsables: [2, 3, 4].map(adresse),
  scrutateurs: [5, 6, 7].map(adresse),
});
