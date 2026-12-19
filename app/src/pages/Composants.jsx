// Page de travail : montre les éléments communs dans tous leurs états.
// Visible à l'adresse /composants, seulement pendant le développement.
import BandeauEtape from "../components/BandeauEtape";
import Bouton from "../components/Bouton";
import MessageErreur from "../components/MessageErreur";
import SuiviTransaction from "../components/SuiviTransaction";
import { NOMS_ETAPES } from "../services/etapes";

export default function Composants() {
  return (
    <div className="pile">
      <h1>Éléments communs</h1>

      <h2>Boutons</h2>
      <div>
        <Bouton>Valider la liste</Bouton>
      </div>
      <div>
        <Bouton leger>Copier</Bouton>
      </div>
      <div>
        <Bouton raison="Il manque la clé d'un scrutateur">Ouvrir les inscriptions</Bouton>
      </div>

      <h2>Étapes</h2>
      {NOMS_ETAPES.map((nom, i) => (
        <BandeauEtape key={nom} etape={i} />
      ))}

      <h2>Messages</h2>
      <MessageErreur code="DoubleVote" />
      <SuiviTransaction etat="enCours" />
      <SuiviTransaction etat="confirme" transaction="0x7c41" reseau={11155111} />
      <SuiviTransaction etat="erreur" erreur="ReseauIndisponible" />
    </div>
  );
}
