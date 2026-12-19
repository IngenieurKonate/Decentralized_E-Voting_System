import { Link, useOutletContext } from "react-router-dom";
import { dateComplete } from "../services/dates";
import { OFFICIELS, PUBLIC } from "../services/roles";

function Acces({ role }) {
  return (
    <li>
      <Link className="carte" to={role.chemin}>
        <strong>{role.nom}</strong>
        <span className="secondaire">{role.description}</span>
      </Link>
    </li>
  );
}

export default function PageElection() {
  const election = useOutletContext();

  return (
    <>
      <title>{`${election.nom} · Votons`}</title>
      <dl className="infos carte">
        <div>
          <dt>Début du vote</dt>
          <dd>{dateComplete(election.debutVote)}</dd>
        </div>
        <div>
          <dt>Fin du vote</dt>
          <dd>{dateComplete(election.finVote)}</dd>
        </div>
        <div>
          <dt>Inscrits</dt>
          <dd>{election.nombreInscrits}</dd>
        </div>
        <div>
          <dt>Votes reçus</dt>
          <dd>{election.nombreVotes}</dd>
        </div>
      </dl>

      <section className="section">
        <h2>Pour tout le monde</h2>
        <ul className="acces">
          {PUBLIC.map((role) => (
            <Acces key={role.chemin} role={role} />
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Pour les officiels</h2>
        <p className="secondaire">Ces pages demandent une connexion avec MetaMask.</p>
        <ul className="acces acces--officiels">
          {OFFICIELS.map((role) => (
            <Acces key={role.chemin} role={role} />
          ))}
        </ul>
      </section>
    </>
  );
}
