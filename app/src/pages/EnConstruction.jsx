import { Link } from "react-router-dom";

// Page provisoire, remplacée au fur et à mesure par les vraies pages.
export default function EnConstruction({ nom, retour }) {
  return (
    <>
      <title>{`${nom} · Votons`}</title>
      <Link className="retour" to={retour}>
        Retour
      </Link>
      <div className="carte pile">
        <h2>{nom}</h2>
        <p>Cette page est en construction.</p>
      </div>
    </>
  );
}
