import { useId } from "react";

// Lit un fichier sans l'envoyer. `lire` reçoit son texte, et son état s'affiche à côté.
export default function ChoixFichier({ nom, lire, charge, erreur, ...reste }) {
  const id = useId();

  async function choisir({ target }) {
    const fichier = target.files[0];
    if (fichier) lire(await fichier.text());
    target.value = ""; // permet de rechoisir le même fichier
  }

  return (
    <div className="champ">
      <strong>{nom}</strong>
      <div className="champ-ligne">
        <input
          id={id}
          className="masque"
          type="file"
          accept=".json,application/json"
          aria-label={nom}
          aria-describedby={`${id}-etat`}
          onChange={choisir}
          {...reste}
        />
        <label className="bouton bouton--leger" htmlFor={id}>
          Choisir le fichier
        </label>
        <span id={`${id}-etat`} role="status" className={erreur ? "champ-erreur" : "secondaire"}>
          {erreur ?? (charge ? "Fichier chargé" : "Aucun fichier")}
        </span>
      </div>
    </div>
  );
}
