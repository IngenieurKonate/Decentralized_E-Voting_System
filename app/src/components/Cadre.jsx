import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { DONNEES_FICTIVES, recommencer } from "../services/elections";
import { oublierPhotos } from "../services/photos";

function revenirAuDepart() {
  oublierPhotos();
  recommencer();
}

// Ce qui entoure toutes les pages : en-tête, contenu, pied de page.
export default function Cadre() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="site">
      <a className="evitement" href="#contenu">
        Aller au contenu
      </a>
      {DONNEES_FICTIVES && (
        <p className="exemple">
          Version en construction : les élections et les votes sont des essais.
          <button type="button" onClick={revenirAuDepart}>
            Revenir au départ
          </button>
        </p>
      )}
      <header className="entete">
        <div className="contenu">
          <Link to="/">
            <img src="/votons_logotype.svg" alt="Votons, accueil" width="134" height="40" />
          </Link>
          <nav aria-label="Navigation principale">
            <NavLink to="/" end>
              Élections
            </NavLink>
            <NavLink to="/creer">Créer une élection</NavLink>
          </nav>
        </div>
      </header>
      <main id="contenu" tabIndex={-1}>
        <div className="contenu">
          <Outlet />
        </div>
      </main>
      <footer className="pied">
        <div className="contenu">Votez en secret. Vérifiez au grand jour.</div>
      </footer>
    </div>
  );
}
