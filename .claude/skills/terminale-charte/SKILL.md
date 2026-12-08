---
name: terminale-charte
description: Charte de construction des espaces de terminale (maths et physique-chimie, et toute matière de terminale ajoutée ensuite) — format des données, écriture du cours, niveaux d'exercices, priorités et quotas, rattachement au programme, règles des pages, circuit de production et définition de « chapitre fini ». À lire AVANT toute création ou modification de contenu, de schéma ou de page sous /terminale/maths ou /terminale/physique-chimie. Lue systématiquement par les agents tle-architecte, tle-auteur-cours, tle-auteur-exercices, tle-auteur-bac, tle-relecteur, tle-eleve-testeur et annales-indexeur.
---

# Charte de construction — terminale

Le plan d'ensemble (pourquoi, feuille de route) est dans `chantiers/terminale/README.md`.
Cette charte dit **comment** construire. En cas d'écart, la charte fait foi ; une fois les
schémas `schemas/terminale/` écrits, **le schéma fait foi** pour les noms de champs et la
§ 3 devient son commentaire (la mettre à jour dans la même PR si un champ change).

**Pour la terminale, cette charte remplace** les règles propres à la première écrites dans
`CLAUDE.md` (§ 2 skill de première, § 7 deux passes, § 9 sans calculatrice, § 12 « notions
de terminale ») : elles restent valables pour la première seulement.

Ordre de lecture pour tout agent : cette charte → le **référentiel de la matière**
(`.claude/skills/bac-<matiere>-terminale-2027/SKILL.md` + `content/terminale/<matiere>/programme.json`)
→ les fichiers déjà écrits du chapitre.

> Tant que le référentiel d'une matière n'existe pas, **aucun contenu** de cette matière ne
> s'écrit. Un agent qui ne le trouve pas s'arrête et le dit.

> Les **quotas** (§ 5.3) sont provisoires : le chapitre pilote de chaque matière mesure le
> volume tenable et les fixe (mettre à jour cette charte dans la PR du pilote).

---

## 1. Les huit règles d'or

1. **L'élève doit pouvoir apprendre seul.** Tout ce qu'il lit se comprend sans professeur :
   l'idée avant la règle, un exemple par définition, aucune étape sautée.
2. **Tout se rattache au programme.** Chaque notion, bloc formel du cours, exercice,
   exercice type bac et question éclair cite les lignes du programme qu'il travaille
   (`capacites`) ; les autres éléments (blocs `idee`, `piege`, `retenir`…, cartes du mémo)
   héritent des lignes de leur notion. Rien d'autre.
3. **Tout le programme exigible est couvert.** Chaque ligne exigible du programme
   appartient à une notion et reçoit les contenus que sa rubrique exige (§ 9.2).
4. **L'important passe devant.** La priorité d'une notion (§ 5) décide de l'ordre, de la
   quantité et des parcours ; elle est affichée avec sa raison.
5. **La difficulté monte par marches.** Comprendre → S'entraîner → Approfondir → Type bac.
   Un exercice ne mobilise que ce qui a été posé **avant** : le cours du chapitre, les
   chapitres précédents dans l'ordre de l'année, la première. Jamais un chapitre ultérieur,
   même en type bac (qui, lui, mélange volontairement ces notions déjà vues).
6. **Exact et recalculé.** Chaque résultat est recalculé par le relecteur ; en physique,
   chaque valeur a son unité et des chiffres significatifs cohérents.
7. **Pas de remplissage.** Les quotas sont des planchers ; au-delà du double, on s'arrête.
   Au-dessus des planchers, un item qui n'apprend rien de neuf à l'élève est retiré ; si
   une notion ne peut pas porter son plancher sans redite, l'auteur le dit et l'orchestrateur
   tranche (écart noté dans la PR).
8. **Le contenu vit dans le JSON, jamais dans les composants.** Aucun texte pédagogique,
   aucune valeur de programme en dur dans le code.

---

## 2. Arborescence et identifiants

```
content/terminale/<matiere>/            matiere ∈ { maths, physique-chimie }
  programme.json                        lignes du programme (référentiel)
  annales.json                          index des sujets passés (annales-indexeur)
  chapitres/<slug>/                     un chapitre de l'année
    meta.json        notions.json       (tle-architecte)
    cours.json       memo.json          (tle-auteur-cours)
    exercices.json   flash.json         (tle-auteur-exercices)
    type-bac.json                       (tle-auteur-bac)
  chapitres/methodes-<matiere>/         la page « Méthodes » (chapitre transverse, § 2.1)
public/figures/terminale/<matiere>/<slug>/<nom>.svg   figures statiques (SVG de préférence)
schemas/terminale/                      schémas Ajv, dont figure.schema.json (jamais ceux de première)
src/lib/terminale/                      chargeur (content.ts), types, validateurs
tests/fixtures/terminale/               chapitre-témoin : même arborescence que content/terminale/
```

**Le chapitre-témoin** (`tests/fixtures/terminale/`) : trois chapitres d'essai
(`temoin-maths`, `temoin-methodes-maths`, `temoin-physique-chimie`) qui contiennent chaque type
de bloc, de réponse et d'exercice, avec des textes d'essai et des lignes de programme fictives
(`bo-m-temoin-…`). Ce n'est pas du contenu : il sert à construire et tester les pages avant le
premier vrai chapitre. Le chargeur ne l'ajoute qu'**en développement**, avec `VITE_TEMOIN=1`
(`npm run dev:temoin`) ; il n'entre jamais dans le site publié (`verify.mjs` le contrôle). Il
passe la couverture sans écart : une évolution des schémas ou des contrôles le met à jour.

Les slugs de chapitre sont en `kebab-case`, sans accent, **uniques entre les matières**
(d'où `methodes-maths` et `methodes-physique-chimie`).

### 2.1 Le chapitre transverse « Méthodes »

Les lignes du programme qui ne relèvent d'aucun chapitre (maths : vocabulaire ensembliste
et logique, algorithmique et programmation ; physique-chimie : mesure et incertitudes,
capacités mathématiques, capacités numériques générales) ont `chapitre: "methodes-<matiere>"`.
Ce chapitre a le même format et le même circuit que les autres (`/tle-chapitre`), avec
`meta.transverse: true` : il s'affiche à `/terminale/<matiere>/methodes` et non dans la liste
des chapitres, et il n'a pas de `type-bac.json`. Les chapitres ordinaires y renvoient
(`revoir`, `rappel`) plutôt que de redire la méthode.

### 2.2 Préfixes

| Objet | Préfixe | Exemple |
|---|---|---|
| Ligne du programme (maths / physique-chimie / première de physique-chimie) | `bo-m-`, `bo-pc-`, `bo-pc1-` | `bo-m-suites-07` |
| Sujet d'annales | `an-` | `an-2024-metropole-j1` |
| Notion | `n-<chapitre>-<slug>` | `n-limites-suites-monotone-bornee` |
| Bloc de cours | `l-<chapitre>-<num3>` | `l-limites-suites-014` |
| Exercice (marches 1 à 3) | `x-<chapitre>-<num3>` | `x-limites-suites-007` |
| Exercice type bac | `tb-<chapitre>-<num3>` | `tb-limites-suites-002` |
| Carte du mémo | `m-<chapitre>-<slug>` | `m-limites-suites-gendarmes` |
| Question éclair | `fl-<chapitre>-<slug>` | `fl-limites-suites-q-puissance-n` |
| Question dans un exercice | `q<n>[a-z]?` | `q2`, `q3b` |

Ces préfixes ne recouvrent aucun préfixe existant (`f- a- c- e- bb-` maths de première,
`fi- qz- ex- ot- eq- oq-` français, `co- ep- ca- me- s-` bac, `go- gt- gc- gq-` grand oral).
Un identifiant publié **ne change plus** (la progression de l'élève y est accrochée) : on
retire un item, on n'en renomme pas.

Stockage local : `btm-2027-*` (maths de terminale), `bpc-2027-*` (physique-chimie). Jamais
croisés avec `bms-2026-*`, `bfr-2026-*`, `btl-2027-*`, `bgo-2027-*`.

---

## 3. Modèle de données (cahier des charges des schémas)

> **Schémas écrits le 2026-09-24** : `schemas/terminale/` (`commun`, `figure`, `programme`,
> `annales`, `meta`, `notion`, `cours`, `exercice`, `type-bac`, `memo`, `flash`). Ils font foi
> pour les noms de champs ; cette section en est le commentaire. Précisions qu'ils ont fixées :
> - tout bloc de cours accepte `titre?` et `capacites?` ; `propriete.conditions` est une
>   **liste** (vide si aucune hypothèse) ; les `etapes` d'un `exemple` et d'une
>   `demonstration` sont des `{ texte, pourquoi? }`, celles d'une `methode` du texte seul ;
> - un renvoi (`rappel.lien`, `lien-matiere.lien`) est typé : `n-…` (notion), `l-…` (bloc)
>   ou `1e:<slug>` (chapitre de maths de première) — les pages en font une adresse ;
> - `indices` est facultatif (absent = aucun indice) ; `figure` se place sur l'exercice, pas
>   sur une question ;
> - numérique : **une** tolérance exactement (`tolerance` ou `toleranceRelative` ≤ 1) ;
>   précision d'affichage par `chiffresSignificatifs` ou `decimales` (ajouté le 2026-10-01
>   pour le pH), jamais les deux ;
> - `meta.domaine` est absent pour le chapitre transverse ; `meta.essentiel` a trois lignes ;
> - `programme.json` : `bo-pc1-…` ⇔ `premiere: true` (alors `chapitre` est facultatif) ;
>   `rubrique: "approfondissement"` ⇒ `exigible: false` ;
> - carte du mémo : `conditions?` est un texte ; question éclair : `duree` en secondes (5 à 60).
>
> La **forme** des marches (§ 6), le nombre d'exercices type bac et tout ce qui dépend du
> programme se contrôlent dans `scripts/couverture-terminale.mjs`, pas dans les schémas.

**Texte** : le rendu du site (`src/components/math/TextWithMath.tsx`) ne connaît que les
paragraphes, `**gras**`, les listes à tirets, les tableaux et le LaTeX KaTeX (`$…$`,
`$$…$$`). Rien d'autre : pas de titre `#`, pas d'italique, pas de bloc de code. Le **code**
(Python) va dans un champ dédié `code` — `{ "langage": "python", "source": "…" }` — affiché
en chasse fixe, jamais interprété (un `**` Python dans un texte deviendrait du gras). Le
champ `code?` existe sur les blocs `methode`, `exemple`, `code`, sur les préambules et sur
les questions. Champs marqués `?` : facultatifs.

### 3.1 `programme.json` — une ligne du programme

```json
{ "id": "bo-m-suites-07", "chapitre": "limites-suites", "partie": "Analyse",
  "section": "Suites", "rubrique": "capacite", "exigible": true,
  "texte": "Établir la convergence d'une suite croissante et majorée.",
  "premiere": false }
```

- `rubrique` ∈ `contenu`, `capacite`, `demonstration`, `algorithme`, `experimentale`,
  `numerique`, `mathematique`, `approfondissement`.
- `exigible: false` pour ce que le programme présente comme non exigible
  (« approfondissements possibles », commentaires). Une ligne non exigible n'est jamais
  exigée par la couverture (§ 9.2) ; elle ne peut être citée que par un bloc `complement`
  du cours ou un exercice de marche 3.
- `texte` = **texte exact du Bulletin officiel**, jamais reformulé.
- `chapitre` = slug d'un chapitre, ou `methodes-<matiere>` (§ 2.1).
- `premiere: true` pour les acquis de première mobilisables (`bo-pc1-…`, physique-chimie) :
  jamais exigés par la couverture ; cités par les blocs `rappel`.

### 3.2 `annales.json` — l'index des sujets passés

```json
{ "complet": false, "depuis": 2021,
  "sujets": [
    { "id": "an-2024-metropole-j1", "annee": 2024, "lieu": "Métropole, jour 1",
      "url": "https://…", "programmeEvalue": "complet",
      "exercices": [
        { "numero": 1, "points": 5, "titre": "Suites et fonctions",
          "capacites": ["bo-m-suites-07", "bo-m-recurrence-01"],
          "formulations": ["Démontrer par récurrence que, pour tout entier naturel n, 0 ≤ uₙ ≤ 2."] } ] } ] }
```

- **Tous les lieux d'examen comptent**, pas seulement la métropole : métropole (jours 1 et
  2), centres étrangers, Amérique du Nord, Amérique du Sud, Asie, Polynésie,
  Nouvelle-Calédonie, Antilles-Guyane, La Réunion…, ainsi que les sujets de secours ou de
  remplacement publiés. Chaque sujet compte pour un, quel que soit le lieu.
- `complet: true` seulement quand tous les sujets publiés depuis `depuis` sont indexés ;
  tant que `false`, **aucune fréquence n'est publiée** (§ 5.1).
- `programmeEvalue` ∈ `complet`, `partiel`. Les sessions 2021 à 2023 étaient prévues en
  mars sur une partie du programme (à relever session par session dans les notes de service) :
  `partiel` + `exclus: [ids]`. Depuis 2024 (juin) : programme complet, à confirmer.

### 3.3 `meta.json`

```json
{ "slug": "limites-suites", "matiere": "maths", "titre": "Limites de suites",
  "titreCourt": "Limites de suites", "domaine": "analyse", "ordre": 20,
  "transverse": false, "description": "Une phrase.",
  "essentiel": [
    { "titre": "Monotone et bornée", "texte": "Une suite croissante et majorée converge." },
    { "titre": "…", "texte": "…" }, { "titre": "…", "texte": "…" } ] }
```

`domaine` : maths `analyse | geometrie | probabilites | combinatoire` ; physique-chimie
`matiere | mouvement | energie | ondes` (thèmes du programme). `ordre` : multiple de 10,
ordre de l'année. `essentiel` (Thibaud, 2026-09-29 : « pas très clair » en simples
phrases) : trois idées, chacune un `titre` de 2 à 5 mots et un `texte` d'une phrase (avec
sa formule s'il y en a une), lisibles **sans avoir lu le cours**, sans jargon non expliqué.

### 3.4 `notions.json`

```json
{ "id": "n-limites-suites-monotone-bornee", "chapitre": "limites-suites",
  "titre": "Suite croissante et majorée",
  "resume": "Prouver qu'une suite a une limite sans la calculer, en montrant qu'elle monte sans dépasser un plafond.",
  "ordre": 50, "priorite": 3, "priorisation": "annales",
  "pourquoi": "Tombé dans 31 sujets sur 38 depuis 2021.",
  "capacites": ["bo-m-suites-07"],
  "prerequis": ["n-recurrence-suites-recurrence", "1e:suites"],
  "attendusBac": ["Justifier que la suite (uₙ) est convergente."] }
```

`resume` (depuis le 2026-09-29) : ce que la notion apprend à faire, en une phrase concrète
de 160 caractères au plus, sans chiffre de fréquence — c'est ce que la carte de la notion
montre sur l'Aperçu. `priorite` ∈ 1, 2, 3 (§ 5). `priorisation` ∈ `annales`, `estimation`.
`pourquoi` : une phrase en clair (le chiffre de la mesure, ou ce qui fonde l'estimation),
gardée comme trace mais **pas répétée sur chaque page** (§ 5.2). Un `attendusBac` relève du
chapitre : jamais une question qui appartient à un chapitre voisin (ex. une loi binomiale
dans le dénombrement). `prerequis` : identifiants de notions, ou `1e:<slug>` pour un
chapitre de maths de première (lien vers `/premiere/maths/<slug>`). `attendusBac` : 0 à 3
formulations **réelles** relevées dans `annales.json` (vide tant que l'index n'existe pas).
**Seulement des questions ou des consignes** (« Déterminer… », « Combien… », « Justifier
que… »), qui se comprennent seules : **jamais une affirmation de vrai-faux** — elle peut être
fausse, et l'élève la lirait comme un fait (retour du chapitre pilote `denombrement`). Mieux
vaut une liste vide qu'une formulation trompeuse.

### 3.5 `cours.json`

```json
{ "chapitre": "limites-suites",
  "sections": [ { "notion": "n-limites-suites-monotone-bornee", "blocs": [ … ] } ] }
```

Une section par notion, dans l'ordre des notions ; **chaque section s'affiche sur sa propre
page** (§ 11). Chaque bloc : `id`, `type`, `titre?`,
`capacites` (obligatoire sur les blocs formels : `definition`, `propriete`,
`demonstration`, `methode`, `exemple`, `experience`, `complement`, `code`, `lien-matiere` ;
facultatif sinon) et les champs de son type (§ 4.2).

### 3.6 Question vérifiable (partagée par « vérifie », exercices, questions éclair)

Une question vérifiable = `enonce` + `reponse` (typée ci-dessous) + `explication`.

| `reponse.type` | Champs de `reponse` | Contrôle |
|---|---|---|
| `qcm` | `choix` (2-5), `bonne` (index), `pourquoiFaux?` (un message par choix, `null` pour le bon) | automatique |
| `qcm-multiple` | `choix`, `bonnes` (indices) | automatique |
| `vrai-faux` | `valeur` (booléen), `justification` | automatique |
| `numerique` | `valeur` (nombre ou `"a/b"`), `tolerance` (absolue) ou `toleranceRelative`, `unite?` (**obligatoire en physique-chimie** si la grandeur en a une), `chiffresSignificatifs?` ou `decimales?` (un pH : nombre de décimales ; jamais les deux) — « Voir la réponse » affiche la valeur ainsi (2,0 ; 3,40) | automatique |
| `ordre` | `elements` (dans le bon ordre ; mélangés à l'affichage) | automatique |
| `redaction` | — (l'élève compare à la solution et se note : réussi, à moitié, raté) | auto-évaluation |

### 3.7 `exercices.json` (marches 1 à 3)

```json
{ "id": "x-limites-suites-007", "chapitre": "limites-suites", "niveau": 2,
  "notions": ["n-limites-suites-monotone-bornee"], "capacites": ["bo-m-suites-07"],
  "titre": "…", "duree": 10, "calculatrice": false, "ordre": 70,
  "preambule?": "…", "code?": { … }, "figure?": { … }, "source?": { … },
  "questions": [
    { "id": "q1", "label": "1.", "enonce": "…", "code?": { … },
      "reponse?": { "type": "numerique", … },
      "indices": ["piste", "première étape faite", "presque la solution"],
      "revoir?": "l-limites-suites-014",
      "solution": "…", "erreurFrequente?": "…" } ] }
```

`notions[0]` est la notion principale (celle qui compte pour les quotas en marches 1 et 2).
`indices` : nombre selon la marche (§ 6). `figure` : `schemas/terminale/figure.schema.json`.

`source?` (exercices et type bac) : `{ "annale?": "an-…", "url?": "https://…",
"adaptation": "données modifiées" }` — `annale` quand l'index existe, sinon `url` du sujet
officiel ; l'un des deux est obligatoire.

### 3.8 `type-bac.json`

Comme un exercice, avec `points` (total), `duree`, `calculatrice`, et par question
`points`, `sousQuestions?`, `attenduCorrecteur` (ce qui rapporte les points), sans
`niveau`. `source?` comme au § 3.7. Une question découpée porte ses `sousQuestions` (au
moins deux : `id`, `label`, `enonce`, `points`, `attenduCorrecteur`, `solution`, et
`reponse?`, `indices?`, `revoir?`, `code?`, `erreurFrequente?`) et n'a alors ni solution, ni
attendu, ni réponse propres. Les totaux (exercice = somme des questions, question = somme
des sous-questions) sont vérifiés par `validate-content.mjs`.

### 3.9 `memo.json` et `flash.json`

Carte du mémo : `id`, `chapitre`, `notion`, `genre` (`definition | propriete | formule |
methode`), `titre`, `enonce`, `conditions?`, `exemple?`, `simplifie` (`coeur`,
`moyenMemo?`, `motCle?` unique dans le chapitre et écrit en clair — mots français accentués,
espaces, pas de tirets d'identifiant —, `image?`) — même esprit que le mode
« simplifié » des formules de première. Hérite des `capacites` de sa notion.

Question éclair : `id`, `chapitre`, `notion`, `capacites`, `enonce`, `reponse` (§ 3.6, jamais
`redaction`), `explication` (1 à 3 lignes), `duree` (≤ 60 s).

---

## 4. Le cours

### 4.1 Déroulé d'une section (une notion)

1. `idee` — pourquoi cette notion, l'intuition, une situation ou une question (sans
   formalisme). **Toujours en premier.**
2. `rappel` — seulement si un prérequis est nécessaire tout de suite (lien vers la première,
   vers le chapitre « Méthodes » ou vers une notion antérieure).
3. Le cœur, en alternance : `definition` / `propriete` → `exemple` → (`demonstration`) →
   `methode` → `exemple` ; un `verifie` après chaque idée importante.
4. `piege` — l'erreur que font les élèves, dès qu'elle existe.
5. `retenir` — **toujours en dernier** : 1 à 3 lignes.

### 4.2 Types de blocs

| Type | Contenu | Règles |
|---|---|---|
| `idee` | `texte` | ≤ 80 mots, tutoiement, aucune formule nouvelle non expliquée. |
| `definition` | `titre`, `texte` | Formulation fidèle au programme ; suivie d'un `exemple` dans les deux blocs. |
| `propriete` | `titre`, `texte`, `conditions`, `admise` | Hypothèses listées à part (`conditions`) : l'élève doit savoir **quand** elle s'applique. `admise: true` si le programme ne la démontre pas. |
| `demonstration` | `de` (id de la propriété), `exigible`, `etapes[]` | `exigible: true` seulement si le programme la liste (rubrique `demonstration`, citée dans `capacites`). |
| `exemple` | `titre`, `enonce`, `etapes[]` (`texte`, `pourquoi?`), `code?` | Dévoilé étape par étape ; dernière étape = conclusion rédigée comme au bac. |
| `methode` | `titre` (« Comment … ? »), `etapes[]` (3 à 6, impératif), `exemple?` (id), `code?` | Une méthode = un geste que le bac demande. |
| `code` | `titre`, `code`, `texte` (ce que fait le programme, ce qu'il renvoie) | Algorithmes du programme ; le relecteur exécute le code. |
| `piege` | `faux`, `juste`, `explication` | L'erreur réelle, sa correction, pourquoi. |
| `retenir` | `texte` | ≤ 3 lignes. |
| `rappel` | `texte`, `lien?` | Court ; renvoie à la première ou aux « Méthodes » plutôt que de tout réécrire. |
| `verifie` | `question` (question vérifiable, § 3.6, pas `redaction`) | < 1 min ; vérifie le bloc qui précède. |
| `figure` | `figure` (`schemas/terminale/figure.schema.json`) | `alt` parlant ; SVG sous `public/figures/terminale/…`. Modèles de lecture graphique : `docs/figure-patterns-catalogue.md`. |
| `anime` | `widget`, `parametres`, `consigne` | Nom d'un composant React existant (registre des figures animées) ; aucun code dans le JSON. N'utiliser qu'un widget déjà livré. |
| `experience` | `titre`, `protocole`, `observation`, `interpretation` | Physique-chimie : relie le cours à une manipulation du programme. |
| `complement` | `titre`, `texte` | « Pour aller plus loin » : seule place (avec la marche 3) des lignes non exigibles. |
| `lien-matiere` | `matiere`, `texte`, `lien?`, `capacites` (lignes de **l'autre** matière) | « Et en physique ? » / « Et en maths ? » — deux phrases au plus, sans introduire de notion absente du programme de la matière où il s'affiche (ex. : le logarithme décimal ne s'écrit que côté physique-chimie tant que le référentiel maths ne l'a pas). |

### 4.3 Écrire pour être compris

- **L'idée avant la règle ; l'exemple juste après.** Jamais deux blocs formels de suite
  sans exemple.
- **Aucun mot technique sans explication** : un terme non vu en première ni plus haut dans
  le chapitre s'explique à sa première apparition, en une proposition.
- **Lire les notations** : la première fois, dire comment elle se lit (« se lit : limite de
  uₙ quand n tend vers plus l'infini »).
- **Aucune étape sautée** dans un exemple ou une démonstration : si un calcul intermédiaire
  n'est pas immédiat pour un élève moyen, il est écrit.
- Phrases ≤ 25 mots ; un bloc de texte ≤ 120 mots ; une idée par bloc.
- **Tutoiement** dans `idee`, `methode`, `piege`, `verifie`, indices et messages ; énoncés
  formels (`definition`, `propriete`) à l'impersonnel, au plus près du programme.
- Le cours **n'a pas de phrase d'accroche creuse** (« Dans ce chapitre passionnant… ») : il
  commence par l'idée.

---

## 5. Priorités

### 5.1 Échelle et mesure

| Valeur | Libellé affiché | Repère (part des sujets où la notion pouvait tomber) |
|---|---|---|
| 3 | **Incontournable** | ≥ 50 % |
| 2 | **Fréquent** | 20 à 50 % |
| 1 | **Plus rare** | < 20 % |

- **Mesure** : `scripts/frequences-annales.mjs <matiere> <chapitre>` (item « compter ce
  qui tombe au bac ») lit `annales.json`, `programme.json` et `notions.json`, et calcule
  pour chaque notion le nombre de sujets où **au moins une** de ses lignes est mobilisée,
  rapporté aux sujets où elle pouvait tomber (les sujets `partiel` ne comptent pas pour
  les lignes exclues). Il refuse de publier tant que `annales.json` n'est pas `complet`.
- L'architecte **recopie** les chiffres du script (il ne les calcule pas), applique les
  repères, puis la **correction « prérequis »** : une notion dont dépendent des notions
  incontournables monte d'un cran ; `pourquoi` le dit (« Indispensable pour étudier une
  fonction »).
- Sans index complet : `priorisation: "estimation"`, valeurs de
  `chantiers/terminale/chapitres-*.md` (révisables par `tle-architecte` avec
  justification) ; `pourquoi` sans chiffre ; l'interface affiche « estimé ».
- **Garde-fou** : dans un chapitre, les incontournables restent **minoritaires** (au plus
  la moitié des notions, sauf si les annales le mesurent). Si tout est prioritaire, rien ne
  l'est.

### 5.2 Effets sur le site

- **Affichage** : étiquette sur la notion partout où elle apparaît. Le `pourquoi` (« Tombé
  dans n sujets sur N… ») **n'est pas répété** sur chaque page (Thibaud, 2026-09-29 :
  « la catégorisation suffit ») ; une seule note par page d'aperçu dit d'où viennent les
  priorités (mesurées ou estimées). Le champ reste la trace de la mesure.
- **Ordre** : dans chaque liste d'une marche, d'un mémo ou d'un parcours, priorité
  décroissante puis `ordre`. Le **cours** garde l'ordre logique (on n'apprend pas le
  théorème avant la définition) mais son sommaire montre les étiquettes.
- **Parcours** : « Réviser l'essentiel » (chapitre) et « Réviser pour le bac » (matière) ne
  prennent que les priorités 3 et 2 ; tirage des questions éclair pondéré 3 : 2 : 1.
- **Progression** : la maîtrise d'un chapitre pondère ses notions par leur priorité.

### 5.3 Quotas (planchers provisoires par notion ; plafond indicatif = double)

| | ★★★ | ★★ | ★ |
|---|---|---|---|
| Exemples résolus (cours) | 2 | 1 | 1 |
| Blocs « vérifie » (cours) | 2 | 1 | 1 |
| Marche 1 — Comprendre (notion principale) | 3 | 2 | 1 |
| Marche 2 — S'entraîner (notion principale) | 3 | 2 | 1 |
| Marche 3 — Approfondir (notion citée) | 1 | 1 | 0 |
| Questions éclair | 3 | 2 | 1 |
| Cartes du mémo | 1 | 1 | 0 |
| Exercices type bac où la notion est citée | 2 | 1 | 0 |

Par chapitre ordinaire : 3 à 5 exercices type bac. Le chapitre « Méthodes » n'a pas de type
bac. Les planchers ne portent que sur les notions ; les exigences par ligne du programme
sont au § 9.2.

Chapitres pilotes : ces planchers ont été tenus sans redite par `denombrement` (maths) et
`acides-bases` (physique-chimie, 2026-10-05 : 4 notions, plafonds atteints en exemples,
« vérifie » et marche 2 pour le pH seulement) ; ils restent tels quels.

---

## 6. Les exercices (trois marches)

| Marche | Nom affiché | But | Forme |
|---|---|---|---|
| 1 | **Comprendre** | Vérifier une notion juste après le cours | 1 à 3 questions à réponse vérifiable (pas `redaction`), 1 notion, ≤ 5 min, **2 indices** (la piste avec `revoir`, puis la première étape), correction courte, `pourquoiFaux` sur les QCM |
| 2 | **S'entraîner** | Appliquer une méthode du cours | 2 à 5 questions, 1 notion principale, 5 à 15 min, **3 ou 4 indices progressifs**, solution rédigée ; réponse vérifiable quand le résultat final est une valeur, sinon `redaction` |
| 3 | **Approfondir** | Combiner, raisonner, prendre une initiative | 3 à 6 questions, ≥ 2 notions, 15 à 30 min, **3 ou 4 indices progressifs**, solution rédigée |

- **Indices** (nombre relevé le 2026-09-29, Thibaud : « plus d'indices, même en
  Comprendre ») : 1 = la piste (quelle notion, quelle méthode — avec `revoir` vers le bloc
  de cours) ; 2 = la première étape faite ; 3 = l'étape suivante ; 4 (question à plusieurs
  étapes) = presque la solution. Des indices différents, jamais des reformulations ; aucun
  ne donne la valeur à saisir : après le dernier vient **« Voir la réponse »** (§ 8).
- **Solution** : rédigée comme au bac (« or », « donc », théorème nommé et hypothèses
  vérifiées), dernière ligne = la réponse. `erreurFrequente` quand une erreur typique existe.
- **Calculatrice** : `calculatrice: true` si elle sert vraiment ; sinon les valeurs restent
  calculables à la main. Les arrondis demandés sont précisés (« à 10⁻³ près »).
- **Énoncé autonome** : toutes les données sont dans l'énoncé ; aucune référence à « la
  figure ci-dessus » sans figure.
- **Ordre dans une marche** : priorité décroissante, puis difficulté croissante.

---

## 7. Type bac

- Suit **le format de l'épreuve** relevé dans le référentiel (durée, points, structure,
  calculatrice). Un exercice type bac = un exercice d'épreuve (maths : 4 à 8 points, un
  sujet = quatre exercices, le sujet dit si la calculatrice est permise ;
  physique-chimie : un sujet = trois exercices indépendants en 3 h 30, points par exercice
  non fixés par la note, documents, calculatrice selon le sujet — référentiel § 3.2).
- Questions enchaînées mais **rattrapables** : résultats intermédiaires donnés (« On admet
  que… ») pour qu'un blocage n'arrête pas l'exercice.
- **Rien de noté qui n'ait été montré** (retour de l'élève-testeur sur `acides-bases`) : un
  geste que le barème note (ex. calculer $10^{-2{,}40}$ sans calculatrice avec une puissance
  de dix donnée) a son exemple dans le cours et au moins un exercice de marche 2 ; le premier
  indice vise l'endroit où l'élève bloque, pas une formule qu'il connaît déjà.
- `attenduCorrecteur` pour chaque question : les éléments qui rapportent les points.
- **Indices** (depuis le 2026-09-29) : 1 ou 2 par élément noté (question sans
  sous-question, ou chaque sous-question) — 2 quand l'élément a plusieurs étapes ; la piste
  avec `revoir`, puis la première étape ; jamais le résultat ni la conclusion d'un « montrer
  que ». Au bac il n'y en a pas : ici, l'élève choisit de les ouvrir.
- Mélange volontaire des notions du chapitre et des chapitres **précédents** (jamais d'un
  chapitre ultérieur, règle d'or 5).
- Adapté d'un vrai sujet : `source` obligatoire (§ 3.7) ; **les corrigés publiés par des
  tiers ne sont jamais recopiés** — la solution est écrite ici.
- Physique-chimie : documents fournis (texte, graphe en SVG, tableau), données en tête, au
  moins une question de résolution de problème par chapitre (marche 3 ou type bac).

---

## 8. Mémo et questions éclair

- **Mémo** : cartes rangées par priorité ; `coeur` = la formule ou la règle nue ;
  `motCle` unique dans le chapitre, en clair (« probabilités totales », pas
  « probabilites-totales » : il s'affiche sous la carte). Pas de carte pour une notion `★` sauf formule à
  connaître par cœur. Affichage (Thibaud, 2026-09-29) : une couleur par genre
  (définition, propriété, formule, méthode) ; **simplifié** à la première visite, puis le
  dernier affichage choisi.
- **Questions éclair** : un fait, un réflexe, < 60 s ; distracteurs = erreurs typiques ;
  `explication` qui enseigne quelque chose. Elles nourrissent la répétition espacée. Elles
  se font dans l'onglet **Exercices** (carte « Questions éclair » en tête, page
  `/exercices/eclair`, filtrable par notion) ; le mémo se termine par un lien vers elles.
- **Voir la réponse** (Thibaud, 2026-09-29) : toute question à réponse vérifiable propose
  « Voir la réponse » sans passer par une réponse fausse — après le dernier indice dans
  les exercices et le type bac, tout de suite dans les `verifie` du cours et les questions
  éclair. Une réponse affichée compte comme ratée.

---

## 9. Programme, couverture et « chapitre fini »

### 9.1 Rattachement

- Chaque ligne de `programme.json` d'un chapitre appartient à **exactement une** notion.
- Tout `capacites` cite des identifiants existants ; un item ne cite que les lignes de ses
  notions, des chapitres précédents dans l'ordre, du chapitre « Méthodes » ou des acquis de
  première.
- **Interdit** : toute notion absente du programme de la matière (liste « hors programme »
  du référentiel : options, programme futur, supérieur). En maths : rien des maths
  expertes (complexes, arithmétique, matrices, graphes) ni des maths complémentaires.

### 9.2 Ce que chaque ligne exigible doit recevoir

| Rubrique | Contenus exigés (chapitre de la ligne) |
|---|---|
| `contenu`, `capacite` | ≥ 1 bloc formel du cours + ≥ 1 exercice (marche 1, 2 ou 3) + ≥ 1 question éclair |
| `demonstration` | 1 bloc `demonstration` avec `exigible: true` |
| `algorithme`, `numerique` | ≥ 1 bloc `code` ou `methode` avec `code` + ≥ 1 exercice |
| `experimentale` | ≥ 1 bloc `experience` ou 1 exercice (l'entraînement complet viendra avec l'épreuve pratique) |
| `mathematique` | ≥ 1 exercice (chapitre « Méthodes » ou chapitre qui l'utilise) |
| non exigible, `premiere: true` | rien d'exigé |

### 9.3 Le contrôle automatique

`scripts/couverture-terminale.mjs <matiere> <chapitre> [--partie cours|exercices]` signale :
identifiants inconnus ou dupliqués, lignes du chapitre hors notion, exigences du § 9.2 non
remplies, planchers du § 5.3 non atteints, citations interdites (chapitre ultérieur, ligne
non exigible hors `complement` / marche 3). `--partie cours` ne contrôle que `meta`,
`notions`, `cours`, `memo` et les exigences qui en dépendent ; `--partie exercices` (par
défaut) contrôle tout.

Le rapport sépare :

- les **écarts** (bloquants ; « rapport vide » = aucun écart, code de sortie 0) : fichier
  illisible ou non conforme au schéma, renvoi vers rien, doublon, total de points faux ; les
  règles ci-dessus ; forme des marches (§ 6 : nombre de questions et d'indices, durée,
  réponse vérifiable et `pourquoiFaux` en marche 1, au moins deux notions en marche 3) ;
  3 à 5 exercices type bac (aucun pour le transverse) ; déroulé d'une section (`idee` en
  premier, `retenir` en dernier) et une section par notion, dans l'ordre ; 3 à 6 notions ;
  incontournables minoritaires (§ 5.1) ; `motCle` unique ; `demonstration` exigible sans
  ligne `demonstration` ; formulation d'`attendusBac` absente de `annales.json` ; image
  introuvable sous `public/figures/` ;
- les **avertissements** (à regarder) : plafond indicatif dépassé (double du plancher),
  carte de mémo pour une notion ★, indices sans `revoir`, valeur numérique sans unité en
  physique-chimie, priorité estimée dont le `pourquoi` contient un chiffre.

Il se termine par le tableau « compté / plancher » par notion, à recopier dans la PR.
Options : `--racine tests/fixtures/terminale` (le chapitre-témoin), `--json`.
`validate-content.mjs` (dans `verify.mjs`) contrôle déjà, pour tout `content/terminale/`,
les schémas et l'intégrité (renvois, doublons, totaux) ; la couverture, elle, se lance
chapitre par chapitre.

### 9.4 Un chapitre (ou une partie) est fini quand

1. le rapport de couverture de la partie est **vide** (ou ses écarts sont tranchés et notés
   dans la PR, règle d'or 7) ;
2. `tle-relecteur` a rendu **PASS** sur chaque fichier livré ;
3. `tle-eleve-testeur` a rendu **CLAIR**, ou ses bloquants sont corrigés et relus ;
4. `node scripts/verify.mjs` affiche VERIFY OK ;
5. `controle-rendu.mjs` ne signale aucun écart et ses quatre captures ont été regardées
   (§ 12) ;
6. `BACKLOG.md` est à jour.

---

## 10. Style et notations

- Français courant, sans anglicisme ; décimales avec virgule : `0{,}5` en LaTeX.
- Intervalles à la française : `[a\,;\,b]`, `]0\,;\,+\infty[` ; loi binomiale
  `\mathcal{B}(n\,;\,p)`.
- Maths : `u_n`, `(u_n)`, `\lim\limits_{n \to +\infty} u_n`, `f'`, `f''`, `\ln`, `e^x`,
  `\int_a^b f(x)\,\mathrm{d}x`, `\vec{u}` et `\overrightarrow{AB}`, `\binom{n}{k}`, `P_A(B)`.
- Physique-chimie : grandeurs en italique LaTeX, unités droites (`\text{m·s}^{-1}` ou
  `\mathrm{m\,s^{-1}}`, un seul style par chapitre), puissances de dix, chiffres
  significatifs cohérents, notations du programme (`[\mathrm{H_3O^+}]`, `\mathrm{p}K_\mathrm{a}`).
- KaTeX seulement : ni `\newcommand`, ni `\require`, ni `\def` ; `aligned` pour les calculs
  sur plusieurs lignes.
- Textes d'interface : la règle du site s'applique (pas d'année, pas d'élève, pas de phrase
  d'accroche) ; typographie via `typographie()` si le chargeur l'emploie.

---

## 11. Les pages (règles d'interface)

- **Mêmes composants pour toutes les matières** de terminale, paramétrés par la matière
  (accent `blue` maths, `violet` physique-chimie, lus dans `SPACES`).
- Onglets du chapitre, dans cet ordre : **Aperçu · Cours · Mémo · Exercices · Type bac**
  (`SectionTabs` ; le mémo suit le cours depuis le 2026-09-29) ; le chapitre « Méthodes »
  n'a pas l'onglet Type bac.
- **Le chapitre reste l'unité de navigation, la notion l'unité de lecture** (décision du
  2026-09-24) : la barre latérale ne liste que les chapitres ; dans l'onglet Cours, **une
  page par notion** (`/terminale/<matiere>/<chapitre>/cours/<notion>`, où `<notion>` est la
  fin de l'identifiant `n-<chapitre>-<notion>` ; `/cours` seul ouvre la dernière notion lue,
  sinon la première). Chaque page de notion suit le gabarit `PageLongue` : sommaire à droite
  dès `xl` qui liste les notions du chapitre (celle en cours surlignée, étiquettes de
  priorité) et les blocs de la notion ; boutons « notion précédente / suivante » ; en fin de
  page, lien vers les exercices de la notion. Rien de replié, **sauf** : réponses des
  `verifie`, étapes des `exemple` (bouton « tout afficher »), démonstrations non exigibles
  (titre visible). À confirmer avec Thibaud sur le chapitre pilote.
- **Taille d'un chapitre** : 3 à 6 notions, chacune lisible en 20 à 40 minutes. Au-delà de
  6, on coupe en deux chapitres (comme « Raisonnement par récurrence et suites » et
  « Limites de suites »), jamais en sous-chapitres.
- **Code** : bloc à chasse fixe, défilement horizontal dans son propre cadre, jamais passé
  par le rendu Markdown.
- **Étiquette de priorité** : un seul composant, trois niveaux, lisible sans la couleur
  (texte + ★), mention « estimé » si `priorisation: "estimation"`.
- **Progression par notion** : à découvrir → découverte (tous les `verifie` répondus) →
  comprise (≥ 75 % des marches 1 réussies) → maîtrisée (+ marches 2 et 3 / type bac réussis,
  questions éclair ≥ 80 %). Seuils réglables, logique pure testée.
- Couleurs par les variables de thème (jamais de gris en dur) ; ordinateur d'abord, lisible
  à 360 px ; une formule trop large défile dans son propre cadre, pas la page.
- Les runners de première (`ExerciseRunner`, `HintSystem`, `ExamRunner`, `Timer`,
  `FormulaCard`, `SimplifiedFormulaCard`, `QcmRunner`, `FigureRenderer`) sont réutilisés
  par adaptateurs ; **leurs schémas et leur comportement en première ne changent pas**.

---

## 12. Circuit de production d'un chapitre

Procédure détaillée : `.claude/commands/tle-chapitre.md`.

1. `tle-architecte` → `meta.json`, `notions.json` (toutes les lignes du chapitre réparties).
   Si `annales.json` est complet : `frequences-annales.mjs`, puis l'architecte recopie les
   chiffres dans les priorités.
2. `tle-auteur-cours` → `cours.json`, `memo.json`.
3. `tle-auteur-exercices` → `exercices.json`, `flash.json` (après le cours).
4. `tle-auteur-bac` → `type-bac.json` (après le cours).
5. `tle-relecteur` sur chaque fichier → PASS obligatoire. Avant chaque relecture, l'auteur a
   lancé `node scripts/controles-mecaniques.mjs <matiere> <chapitre>` (aucun bloquant) ; aux
   tours 2 et 3, le relecteur refait toutes ses passes sur les items modifiés
   (`scripts/extraire-items.mjs`), avec son rapport précédent. **Trois relectures au plus** par
   fichier : si la troisième rend encore NEEDS_REVISION, l'orchestrateur pose la question
   à Thibaud. L'orchestrateur compte les tours et les transmet au relecteur.
6. `tle-eleve-testeur` sur le cours et les exercices, **dans une version sans réponses**
   (`node scripts/sans-reponses.mjs <matiere> <chapitre> --sortie <fichier>` : ni solution,
   ni indice, ni explication ; choix des QCM gardés, remises en ordre mélangées) ; les
   corrections ne lui sont données qu'après ses essais. Bloquants corrigés puis relus.
7. `scripts/couverture-terminale.mjs` et `node scripts/verify.mjs` → § 9.4.
8. Rendu contrôlé par `node scripts/controle-rendu.mjs <matiere> <chapitre> --partie …` :
   Aperçu, chaque notion, Mémo, une page par marche, un type bac ; clair et sombre ; 1280 px
   et 390 px ; aucun défilement horizontal, aucune erreur KaTeX ni de console. Les quatre
   captures qu'il désigne sont regardées.
9. `BACKLOG.md` mis à jour ; PR avec le résumé des rapports.

Les agents n'écrivent que leurs fichiers (le relecteur et l'élève-testeur : leur seul
rapport, hors dépôt) ; seul l'orchestrateur (la session) lance les scripts, commite et
ouvre la PR. Une session = une partie d'un chapitre, sans travail d'interface.

---

## 13. Anti-patterns

- ❌ Écrire du contenu sans référentiel de la matière, ou citer une ligne du programme de
  mémoire.
- ❌ Une définition sans exemple ; un théorème sans ses hypothèses ; un exemple qui saute
  une étape.
- ❌ Un exercice (type bac compris) qui demande une notion d'un chapitre ultérieur ; un
  exercice de marche 1 ou 2 qui demande une notion pas encore vue dans le cours.
- ❌ Des indices qui disent la même chose ; une solution d'une ligne.
- ❌ Une réponse numérique de physique sans unité ; des chiffres significatifs fantaisistes.
- ❌ Une priorité sans `pourquoi` ; une estimation présentée comme une mesure ; un chiffre
  de fréquence calculé à la main ou sur un index incomplet.
- ❌ Des formulations « du bac » inventées dans `attendusBac` (elles viennent des annales).
- ❌ Recopier un corrigé publié par un tiers.
- ❌ Du code Python dans un champ texte ; du texte pédagogique dans un composant ; un widget
  animé écrit dans le JSON.
- ❌ Modifier un schéma, un composant ou un contenu de première pour la terminale.
