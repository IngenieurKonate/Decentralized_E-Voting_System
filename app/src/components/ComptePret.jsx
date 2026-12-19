import { connecterMetaMask, passerSurReseauVoulu, useSession } from "../services/compte";
import { RESEAU_VOULU, RESEAUX } from "../services/reseaux";
import Bouton from "./Bouton";
import { useDemande } from "./ChoixCompte";
import MessageErreur from "./MessageErreur";

// Affiche son contenu quand un compte est connecté, sur le bon réseau.
// Sinon, explique quoi faire.
export default function ComptePret({ children }) {
  const { mode, compte, reseau, enReprise } = useSession();
  const { erreur, enCours, essayer } = useDemande();

  if (enReprise) return <p role="status">Connexion à MetaMask</p>;
  if (mode === "essai" || (compte && reseau === RESEAU_VOULU)) return children;

  const { nom } = RESEAUX[RESEAU_VOULU];
  return (
    <div className="message pile">
      {compte ? (
        <>
          <div>
            <strong>MetaMask n'est pas sur le bon réseau</strong>
            Cette élection se trouve sur {nom}.
          </div>
          <Bouton disabled={enCours} onClick={() => essayer(passerSurReseauVoulu)}>
            Passer sur {nom}
          </Bouton>
        </>
      ) : (
        <>
          <div>
            <strong>Aucun compte connecté</strong>
            Connectez le compte MetaMask de votre rôle.
          </div>
          <Bouton disabled={enCours} onClick={() => essayer(connecterMetaMask)}>
            Connecter MetaMask
          </Bouton>
        </>
      )}
      {erreur && <MessageErreur code={erreur} />}
    </div>
  );
}
