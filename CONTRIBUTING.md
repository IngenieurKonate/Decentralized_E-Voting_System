# Règles de travail

À lire avant de commencer. Ces règles évitent de casser le travail des autres.

## Qui travaille où

| Dossier | Contenu | Responsable |
|---|---|---|
| `circuits/` | Circuits de vote et de déchiffrement, préparation des clés, outil du scrutateur, leurs tests | Michel |
| `blockchain/` | Contrats, vérificateurs, déploiement, leurs tests | Karamo |
| `app/` | Application web | Bachirou |
| `relayer/` | Relayeur | Bachirou |
| `shared/crypto/` | Calculs communs (Michel), arbre de Merkle (Karamo) | Michel, Karamo |
| `shared/zk/` | Dernière version qui marche des fichiers de preuve (`.wasm`, `.zkey`) | Michel |
| `shared/contracts/` | Adresses des contrats et liste de leurs fonctions (ABI) | Karamo |
| `tests_complets/` | Tests du système entier, de l'inscription au résultat | Tous |
| `Docs/` | Sujet, cadrage, PRD, contrat d'interface, rapport | Tous |

## Les branches

| Branche | Responsable | Dossiers |
|---|---|---|
| `circuit` | Michel | `circuits/`, `shared/zk/`, `shared/crypto/` |
| `blockchain` | Karamo | `blockchain/`, `shared/contracts/`, l'arbre de Merkle dans `shared/crypto/` |
| `application` | Bachirou | `app/`, `relayer/` |
| `main` | Tous | Le projet complet, dans une version qui marche |

Pour `Docs/` et `tests_complets/`, chacun passe par sa propre branche.

## Les 8 règles

1. **Chacun travaille dans ses dossiers.** Une erreur dans le dossier d'un autre ? On le prévient, on ne la corrige pas à sa place.
2. **Chacun travaille sur sa branche, puis valide sur `main`.** `main` contient toujours une version qui marche. On ne force jamais un envoi (`git push --force`), car cela peut effacer le travail des autres.
3. **On récupère `main` dans sa branche chaque matin,** et on valide son travail sur `main` au moins une fois par jour s'il marche.
4. **On lance les tests de sa partie avant de valider sur `main`.** S'ils échouent, le travail reste sur la branche.
5. **`shared/` et `Docs/contrat_interface.md` : accord d'un autre membre obligatoire.** On écrit dans le groupe et on attend la réponse avant de valider sur `main`.
6. **Les choix communs sont figés** une fois `Docs/contrat_interface.md` validé par les trois :
   - les formules (empreinte, nullifier, chiffrement) ;
   - 10 cases et 8 192 électeurs maximum ;
   - l'ordre des données publiques des preuves ;
   - les noms des fonctions du contrat.
7. **Tout le monde utilise les mêmes versions des outils.** Toutes les dépendances sont dans le `package.json` à la racine, et on les installe avec `npm ci`. Pour en ajouter une, on prévient le groupe, on lance `npm install --save-exact nom-du-paquet` à la racine, puis on envoie `package.json` et `package-lock.json` ensemble.
8. **Aucun secret ni vraie identité sur GitHub :** ni clé privée, ni fichier `.env`, ni vrai numéro de CNIE. Sur Sepolia, on utilise des wallets créés pour le projet, jamais un wallet personnel. Une clé envoyée par erreur doit être remplacée : la supprimer ne l'efface pas de l'historique.

## Si le circuit change

Michel envoie ensemble les nouveaux `.wasm` et `.zkey`, et Karamo reçoit le nouveau vérificateur et redéploie. Si un seul des deux change, le contrat refuse tous les votes, et Git ne signale rien.

## Les commandes de tous les jours

Exemple pour Michel. Les autres remplacent `circuit` par leur branche et `circuits/` par leur dossier.

**1. Le matin : récupérer le travail des autres**

```bash
git switch circuit
git pull
git fetch origin
git merge origin/main
```

**2. Pendant la journée : enregistrer son travail sur sa branche**

```bash
git add circuits/
git commit -m "Ajoute le circuit de vote"
git push
```

On évite `git add .`, qui peut envoyer des fichiers par erreur.

**3. Quand ça marche : valider sur `main`**

On refait d'abord l'étape 1 et on relance ses tests, puis :

```bash
git switch main
git pull
git merge circuit
git push
git switch circuit
```

En cas de conflit, on ne choisit pas au hasard : on appelle la personne qui a modifié le même fichier.

## Fichiers lourds

- GitHub refuse les fichiers de plus de 100 Mo.
- On envoie `.wasm` et `.zkey` dans `shared/zk/` seulement quand une version marche, pas à chaque essai.
- Les fichiers `.ptau` ne sont jamais envoyés.
