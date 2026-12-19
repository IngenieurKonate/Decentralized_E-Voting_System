import { Link, Outlet, useParams } from "react-router-dom";
import { useElection } from "../services/elections";
import BandeauEtape from "./BandeauEtape";
import MessageErreur from "./MessageErreur";

// Entoure toutes les pages d'une élection : son nom et son étape restent visibles en haut.
// Les pages récupèrent l'élection avec useOutletContext().
export default function CadreElection() {
  const { id } = useParams();
  const { donnees: election, erreur } = useElection(id);

  if (erreur) {
    return (
      <div className="pile">
        <MessageErreur code={erreur} />
        <Link to="/">Voir toutes les élections</Link>
      </div>
    );
  }
  if (!election) return <p role="status">Chargement de l'élection</p>;

  return (
    <>
      <div className="tete-election">
        <h1>{election.nom}</h1>
        <BandeauEtape etape={election.etape} />
      </div>
      <div className="section">
        <Outlet context={election} />
      </div>
    </>
  );
}
