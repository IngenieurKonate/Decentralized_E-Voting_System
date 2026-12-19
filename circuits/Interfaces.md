# Interfaces : Votons (partie cryptographie, Michel)

> Fichier à valider par Karamo et Bachirou. Une fois validé, toute modification doit être annoncée.

## 1. Conventions communes

| Élément | Définition |
|---|---|
| Corps | BN254 (alt_bn128), `p = 21888242871839275222246405745257275088548364400416034343698204186575808495617` |
| Courbe ElGamal | Baby Jubjub (twisted Edwards sur BN254), circomlib |
| Générateur G | `Base8` : `x = 5299619240641551281634865583518297030282874472190772894086521144482721001553`, `y = 16950150798460657717958625567821834550301663161624707787222815936182638968203` |
| Neutre | `(0, 1)` |
| Ordre du sous-groupe | `l = 2736030358979909402780800718157159386076813972158567259200215660948447373041` (251 bits) |
| Scalaires (`s`, `r`, `sk`) | entiers dans `[1, l-1]`, **toujours < 2^251** (le circuit refuse sinon) |
| Hash | `Poseidon` de circomlib (mêmes constantes que `circomlibjs` et que le contrat Poseidon de circomlibjs) |
| CNIE → entier | majuscules, sans espace, `[A-Z0-9]{3,16}`, octets ASCII en big-endian (`cnieToField` dans `circuits/lib/votons.js`) |

## 2. Formules (identiques au cadrage §3.5)

```
h = Poseidon(cnie)          e = Poseidon(s)          f = Poseidon(h, e)        (feuille)
n = Poseidon(s, electionId) (nullifier)
Case i : C1_i = r_i·G ,  C2_i = v_i·G + r_i·PK ,  v_i ∈ {0,1}
PK = PK1 + PK2 + PK3
```

## 3. Arbre de Merkle (pour Karamo, contrat)

- Profondeur **13**, nœud interne = `Poseidon(gauche, droite)` (2 entrées).
- Feuille vide = `0`. `zeros[0] = 0`, `zeros[i+1] = Poseidon(zeros[i], zeros[i])`.
- La feuille d'index `k` est à gauche si le bit `k` du niveau courant vaut 0, à droite si 1.
- Racine d'un arbre vide = `zeros[13]`.
- Les valeurs `zeros[]` sont calculées par `V.zeros` (voir `circuits/lib/votons.js`) : **à coder en dur dans le contrat**.

## 4. Circuit de vote : `circuits/vote.circom`  (72 483 contraintes)

Signaux **publics**, dans cet ordre exact (46 valeurs) :

| Indice | Signal | Remarque |
|---|---|---|
| 0 | `root` | le contrat compare à la racine figée |
| 1 | `nullifier` | le contrat refuse s'il est déjà utilisé |
| 2 | `electionId` | le contrat compare à l'identifiant de l'élection |
| 3 | `nbSlots` | nombre de cases utilisées (candidats + blanc), 1..10 ; le contrat compare à l'élection |
| 4–5 | `pk[0], pk[1]` | le contrat compare à la clé publique commune |
| 6–15 | `c1x[0..9]` | |
| 16–25 | `c1y[0..9]` | |
| 26–35 | `c2x[0..9]` | |
| 36–45 | `c2y[0..9]` | |

Le contrat **doit** vérifier lui-même que `root`, `electionId`, `nbSlots`, `pk` valent les valeurs de l'élection : le circuit ne fait que les relier à la preuve.

Appel du vérificateur généré par snarkjs : `verifyProof(uint[2] a, uint[2][2] b, uint[2] c, uint[46] pubSignals)`.

Ajout au total chiffré (case i) : `T1_i += (c1x[i], c1y[i])`, `T2_i += (c2x[i], c2y[i])` (addition Baby Jubjub). Neutre initial `(0,1)`.

## 5. Circuit de déchiffrement : `circuits/decrypt.circom`  (6 359 contraintes)

Signaux publics, dans cet ordre (6 valeurs) : `c1x, c1y` (= `T1_i`), `pkx, pky` (clé publique du scrutateur k), `dx, dy` (= `D_k`).
Privé : `sk`. Prouve `pk = sk·G` et `D = sk·C1`.

Résultat de la case i : `t·G = T2_i − D_1 − D_2 − D_3`, puis `t` retrouvé hors chaîne (essai de 0 à 8192) ; le contrat vérifie `t·G` et publie `t`.

**Cas limite** : si aucun vote n'a été émis, `T1_i = (0,1)` : pas de preuve de déchiffrement (le circuit ne gère pas ce point), le total est 0.

## 6. Ce que Bachirou reçoit (navigateur)

`build/vote_js/vote.wasm`, `build/final/decrypt.zkey`, et un exemple d'entrée JSON (`circuits/scripts/gen-example.js`). Noms d'entrée : `root, nullifier, electionId, nbSlots, pk, c1x, c1y, c2x, c2y, cnie, s, pathElements, pathIndices, v, r`.

## 7. Limites connues (à connaître pour la présentation)

1. Le circuit ne vérifie pas que `pk` est un point valide du sous-groupe : c'est le contrat/les scrutateurs qui le garantissent (`pk` vient de leurs clés).
2. `EscalarMulAny` (circomlib) n'est pas valide pour le point à l'infini : voir cas limite §5.
3. Anonymat : le relayeur voit l'adresse IP de l'électeur ; à signaler dans le rapport.
4. Phase 2 Groth16 : sécurité = au moins un des 3 contributeurs honnête.
