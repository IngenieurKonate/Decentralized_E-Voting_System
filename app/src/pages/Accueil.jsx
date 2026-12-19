import { Link } from "react-router-dom";
import MessageErreur from "../components/MessageErreur";
import { periode } from "../services/dates";
import { useElections } from "../services/elections";
import { NOMS_ETAPES } from "../services/etapes";

export default function Accueil() {
  const { donnees: elections, erreur } = useElections();

  return (
    <>
      <title>Votons</title>
      <section className="ouverture">
        <div className="ouverture-texte">
          <h1>
            <span>Votez en secret.</span>
            <span className="compte">Vérifiez au grand jour.</span>
          </h1>
          <p>
            Chaque personne inscrite vote une seule fois. Personne ne sait pour qui vous avez voté.
            Et chacun peut vérifier le résultat.
          </p>
          <Link className="bouton" to="/creer">
            Créer une élection
          </Link>
        </div>
        <img className="ouverture-symbole" src="/votons_symbole.svg" alt="" />
      </section>

      <section aria-labelledby="titre-elections">
        <div className="titre-ligne">
          <h2 id="titre-elections">Les élections</h2>
        </div>
        {erreur && <MessageErreur code={erreur} />}
        {!elections && !erreur && <p role="status">Chargement des élections</p>}
        {elections?.length === 0 && <p>Aucune élection pour le moment. Créez la première.</p>}
        {elections?.length > 0 && (
          <ul className="elections">
            {elections.map((e) => (
              <li key={e.id} className="election">
                <Link to={`/elections/${e.id}`}>{e.nom}</Link>
                <span>Étape : {NOMS_ETAPES[e.etape]}</span>
                <span className="election-dates">Vote {periode(e.debutVote, e.finVote)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
