import Copier from "./Copier";

// Le reçu prouve que le vote est enregistré. Il ne dit jamais pour qui.
export default function Recu({ election, transaction }) {
  return (
    <section className="carte recu pile" role="status">
      <div className="recu-titre">
        <img src="/votons_symbole.svg" alt="" width="56" height="56" />
        <h3>Votre vote est compté</h3>
      </div>
      <dl className="pile">
        <div>
          <dt className="secondaire">Numéro de transaction</dt>
          <dd className="repere">{transaction}</dd>
        </div>
        <div>
          <dt className="secondaire">Élection</dt>
          <dd>{election.nom}</dd>
        </div>
      </dl>
      <p>Gardez ce numéro. Il prouve que votre vote est enregistré, sans dire pour qui.</p>
      <div>
        <Copier texte={transaction}>Copier le numéro</Copier>
      </div>
    </section>
  );
}
