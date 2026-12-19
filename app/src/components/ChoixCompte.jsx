import { useState } from "react";
import { changerCompte, connecterMetaMask, revenirEssai, useSession } from "../services/compte";
import { abregerAdresse } from "../services/textes";
import MessageErreur from "./MessageErreur";

// Montre le compte utilisé et permet d'en changer.
// `children` est ce qui s'affiche en mode essai, par exemple la liste des comptes.
export default function ChoixCompte({ children }) {
  const { mode, compte } = useSession();
  const { erreur, enCours, essayer } = useDemande();

  return (
    <div className="choix-compte">
      {mode === "essai" ? (
        <>
          {children}
          <button
            type="button"
            className="lien"
            disabled={enCours}
            onClick={() => essayer(connecterMetaMask)}
          >
            {enCours ? "Ouvrez MetaMask" : "Connecter MetaMask"}
          </button>
        </>
      ) : (
        <>
          {compte && (
            <span title={compte}>
              MetaMask <span className="repere">{abregerAdresse(compte)}</span>
            </span>
          )}
          {compte && (
            <button
              type="button"
              className="lien"
              disabled={enCours}
              onClick={() => essayer(changerCompte)}
            >
              Changer de compte
            </button>
          )}
          <button type="button" className="lien" onClick={revenirEssai}>
            Comptes d'essai
          </button>
        </>
      )}
      {erreur && <MessageErreur code={erreur} />}
    </div>
  );
}

// Suit une demande faite à MetaMask : en cours, puis réussie ou en erreur
export function useDemande() {
  const [etat, setEtat] = useState({});

  async function essayer(demande) {
    setEtat({ enCours: true });
    try {
      await demande();
      setEtat({});
    } catch (erreur) {
      setEtat({ erreur: erreur.message });
    }
  }

  return { ...etat, essayer };
}
