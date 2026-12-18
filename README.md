# Votons

## 1. Description

Votons est une plateforme de vote électronique sur Ethereum. Chacun vote une seule fois, personne ne sait qui a voté quoi, et tout le monde peut vérifier le résultat.

Un administrateur crée l'élection de son choix depuis le site. Au moment de voter, l'électeur prouve qu'il est inscrit sans dire qui il est, grâce à une preuve cryptographique (ZK-SNARK).

```text
┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│ INSCRIPTION  │───>│  VALIDATION  │───>│     VOTE     │───>│ DÉPOUILLEMENT│───>│   RÉSULTAT   │
│              │    │              │    │              │    │              │    │              │
│ Un agent     │    │ 2 respon-    │    │ Vote chiffré │    │ 3 scrutateurs│    │ Publié et    │
│ vérifie la   │    │ sables sur 3 │    │ et anonyme   │    │ ouvrent      │    │ vérifiable   │
│ carte        │    │ valident     │    │              │    │ le total     │    │ par tous     │
└──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘
```

## 2. Structure du repo

```text
Votons/
├── circuits/                      Règles de la preuve (Circom)
│   ├── src/                       Circuits de vote et de déchiffrement
│   ├── scripts/                   Compilation, préparation des clés, outil du scrutateur
│   └── test/                      Tests des circuits
│
├── blockchain/                    Contrats intelligents (Solidity)
│   ├── contracts/                 Élections, votes et vérification des preuves
│   ├── scripts/                   Mise en ligne des contrats, en local ou sur Sepolia
│   └── test/                      Tests des contrats
│
├── app/                           Site web (React)
│   └── src/
│       ├── pages/                 Une page par rôle : admin, agent, électeur...
│       ├── components/            Éléments réutilisés : boutons, formulaires...
│       └── services/              Lien avec la preuve, MetaMask et les contrats
│
├── relayer/                       Serveur qui transmet les votes et paie les frais
│
├── shared/                        Ce que les parties partagent
│   ├── crypto/                    Calculs communs : empreintes, chiffrement, arbre
│   ├── zk/                        Fichiers pour créer les preuves
│   └── contracts/                 Adresses et fonctions des contrats
│
├── tests_complets/                Tests du système entier, de l'inscription au résultat
│
├── Docs/
│   ├── Project_proposal.md        Sujet du professeur
│   ├── Document_de_cadrage.pdf    Le projet expliqué, les tâches et le planning
│   ├── Document_de_cadrage.tex    Source du PDF
│   ├── PRD.md                     Ce que fait l'application, page par page
│   ├── contrat_interface.md       Ce que les parties s'échangent
│   └── rapport/                   Rapport final
│
├── package.json                   Liste des dépendances
├── package-lock.json              Versions exactes des dépendances
├── CONTRIBUTING.md                Règles de travail et commandes Git
└── README.md                      Ce fichier
```

## 3. Prise en main

**À installer avant :** [Git](https://git-scm.com), [Node.js 24](https://nodejs.org) et [MetaMask](https://metamask.io). Pour travailler sur les circuits, il faut aussi [Circom 2.2.3](https://github.com/iden3/circom/releases/tag/v2.2.3).

**Installer le projet :**

```bash
git clone https://github.com/IngenieurKonate/Votons.git
cd Votons
npm ci
```

`npm ci` installe toutes les dépendances du projet en une seule fois.

Avant de coder, lire les [règles de travail](CONTRIBUTING.md).
