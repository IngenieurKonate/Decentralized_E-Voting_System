import { useEffect } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { useCompte, utiliserCompte } from "../services/compte";
import { comptesDuRole, OFFICIELS } from "../services/roles";

const SANS_ROLE = "0x000000000000000000000000000000000000dEaD";

// Entoure la page d'un officiel : choix du compte et contrôle de son rôle.
// Sans le bon rôle, aucune action ne s'affiche. La vraie protection est dans le contrat.
export default function CadreOfficiel({ chemin, children }) {
  const election = useOutletContext();
  const compte = useCompte();
  const { nom } = OFFICIELS.find((role) => role.chemin === chemin);
  const autorises = comptesDuRole(election, chemin);
  const comptes = listerComptes(election);

  // En arrivant sur la page, on prend un compte qui a le bon rôle
  useEffect(() => {
    if (!autorises.includes(compte)) utiliserCompte(autorises[0]);
  }, [election.id, chemin]);

  return (
    <>
      <title>{`${nom} · ${election.nom}`}</title>
      <Link className="retour" to="..">
        Retour
      </Link>
      <div className="pile">
        <div className="titre-ligne titre-ligne--compte">
          <h2>{nom}</h2>
          <label className="compte-essai">
            <span>Compte d'essai</span>
            <select
              value={comptes.some(([, adresse]) => adresse === compte) ? compte : SANS_ROLE}
              onChange={({ target }) => utiliserCompte(target.value)}
            >
              {comptes.map(([titre, adresse]) => (
                <option key={adresse} value={adresse}>
                  {titre}
                </option>
              ))}
              <option value={SANS_ROLE}>Sans rôle</option>
            </select>
          </label>
        </div>
        {autorises.includes(compte) ? (
          // Changer de compte vide les champs et les messages du précédent
          <div key={compte} className="pile">
            {children}
          </div>
        ) : (
          <div className="message">
            <strong>Ce compte n'a pas le bon rôle</strong>
            Cette page est réservée au rôle « {nom} » de cette élection.
          </div>
        )}
      </div>
    </>
  );
}

const listerComptes = (election) =>
  OFFICIELS.flatMap(({ chemin, nom }) => {
    const adresses = comptesDuRole(election, chemin);
    return adresses.map((adresse, i) => [adresses.length > 1 ? `${nom} ${i + 1}` : nom, adresse]);
  });
