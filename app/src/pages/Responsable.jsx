import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import Bouton from "../components/Bouton";
import CadreOfficiel from "../components/CadreOfficiel";
import Confirmation from "../components/Confirmation";
import SuiviTransaction from "../components/SuiviTransaction";
import { useCompte } from "../services/compte";
import { validerListe } from "../services/elections";
import { ETAPE } from "../services/etapes";
import { abreger, compter } from "../services/textes";
import { useAction } from "../services/useAction";

export default function Responsable() {
  return (
    <CadreOfficiel chemin="responsable">
      <Validation />
    </CadreOfficiel>
  );
}

function Validation() {
  const election = useOutletContext();
  const compte = useCompte();
  const [aConfirmer, setAConfirmer] = useState(false);
  const { suivi, enCours, lancer } = useAction();

  let raison;
  if (election.valides.includes(compte)) raison = "Vous avez validé la liste";
  else if (election.etape < ETAPE.VALIDATION) raison = "Les inscriptions ne sont pas fermées";
  else if (election.etape > ETAPE.VALIDATION) raison = "La liste est déjà validée";

  return (
    <>
      <div className="carte pile">
        <p className="grand-nombre">{compter(election.nombreInscrits, "inscrit")}</p>
        {election.feuilles.length > 0 && (
          <>
            <p className="secondaire">
              Chaque nombre est l'empreinte d'un électeur. Elle ne montre ni son nom ni son numéro.
            </p>
            <ol className="empreintes repere" tabIndex={0} aria-label="Liste des inscrits">
              {election.feuilles.map((feuille, i) => (
                <li key={feuille} title={feuille}>
                  <span className="secondaire">{i + 1}</span>
                  {abreger(feuille)}
                </li>
              ))}
            </ol>
          </>
        )}
      </div>

      <div className="carte pile">
        <p>
          Validations : <strong>{election.nombreValidations} / 2</strong>
        </p>
        <Bouton raison={raison} disabled={enCours} onClick={() => setAConfirmer(true)}>
          Valider la liste
        </Bouton>
      </div>
      <SuiviTransaction {...suivi} />

      {aConfirmer && (
        <Confirmation
          titre="Valider la liste ?"
          bouton="Valider la liste"
          onConfirmer={() => {
            setAConfirmer(false);
            lancer(() => validerListe(election.id));
          }}
          onAnnuler={() => setAConfirmer(false)}
        >
          <p>
            Vous confirmez une liste de {compter(election.nombreInscrits, "inscrit")}. À la
            deuxième validation, le vote s'ouvre et la liste ne peut plus changer.
          </p>
        </Confirmation>
      )}
    </>
  );
}
