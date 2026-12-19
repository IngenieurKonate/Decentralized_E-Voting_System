import { BrowserRouter, Route, Routes } from "react-router-dom";
import Cadre from "./components/Cadre";
import CadreElection from "./components/CadreElection";
import Accueil from "./pages/Accueil";
import Administrateur from "./pages/Administrateur";
import Composants from "./pages/Composants";
import CreerElection from "./pages/CreerElection";
import EnConstruction from "./pages/EnConstruction";
import Introuvable from "./pages/Introuvable";
import PageElection from "./pages/PageElection";
import { OFFICIELS, PUBLIC } from "./services/roles";

// Pages déjà faites. Les autres affichent « en construction ».
const PAGES = { admin: <Administrateur /> };

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Cadre />}>
          <Route index element={<Accueil />} />
          <Route path="creer" element={<CreerElection />} />
          <Route path="elections/:id" element={<CadreElection />}>
            <Route index element={<PageElection />} />
            {[...PUBLIC, ...OFFICIELS].map(({ chemin, nom }) => (
              <Route
                key={chemin}
                path={chemin}
                element={PAGES[chemin] ?? <EnConstruction nom={nom} retour=".." />}
              />
            ))}
          </Route>
          {import.meta.env.DEV && <Route path="composants" element={<Composants />} />}
          <Route path="*" element={<Introuvable />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
