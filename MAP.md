# MAP — bac-maths-1ere-spe-2026

> Carte du repo pour démarrer sans explorer. Entretenue par le workflow MAP (fleet-kit).
> Le détail des conventions est dans CLAUDE.md — cette carte dit seulement OÙ aller.

## Quoi
Application de révision du bac couvrant **la première et la terminale**. Les textes restent
généraux : ni élève, ni année, ni matière dans les titres ; le barème du bac (`content/bac/`)
suit un profil pris **en exemple**. Cinq espaces (année × matière) + deux outils transverses :
- Terminale : `/terminale/maths`, `/terminale/physique-chimie` (pages Aperçu, Cours, Exercices,
  Type bac et Mémo prêtes, visibles sur le chapitre-témoin ; structure et méthode dans `chantiers/terminale/` + charte
  `terminale-charte` ; **maths** : 15 chapitres complets ; **physique-chimie** : 4 chapitres (Acides/bases, Mouvement, Analyse physique, Deuxième loi de Newton)),
  `/terminale/grand-oral` (l'épreuve, préparation, exposé, entretien, oral blanc minuté ; « Mes 2
  questions » = cadre rempli par l'élève)
- Première : `/premiere/maths` (EAM, 4 modes + bac blanc), `/premiere/francais` (EAF écrit + oral
  par élève) — complets
- Outils : `/simulateur` (régler ses notes, moyenne et mention en direct), `/le-bac` (mode
  d'emploi : épreuves, coefficients, calendrier, mentions) — complets

Vite + React 18 + TS strict, KaTeX, Zustand, contenu 100 % JSON validé par Ajv. GitHub Pages.

## Arborescence annotée
```
CLAUDE.md               # LA référence : conventions, workflow 2 passes, anti-patterns
.claude/
  mods/choix-modele/    # mod Claude Code : propose de changer modèle/effort
  skills/
    bac-maths-premiere-spe-2026/SKILL.md  # programme officiel maths (source de vérité)
    bac-francais-premiere-2026/SKILL.md   # cadre EAF français (source de vérité)
    terminale-charte/SKILL.md   # CHARTE de construction de la terminale
    bac-maths-terminale-2027/   # RÉFÉRENTIEL maths de terminale
    bac-physique-chimie-terminale-2027/  # RÉFÉRENTIEL physique-chimie de terminale
  agents/               # chapter-author, pedagogical-reviewer, french-* (première)
                        # tle-* (terminale) + annales-indexeur
  commands/             # /new-chapter, /verify-conformity, /tle-chapitre…
chantiers/terminale/    # PLAN DIRECTEUR + découpage chapitres + annales + optimisation
content/
  chapters/<slug>/      # maths première : meta, formulas, automatisms, classics, exam-style
  francais/<module>/    # français première : fiches, quiz, exercices + oral/
  bac/                  # coefficients, epreuves, calendrier, mentions, sources
  terminale/grand-oral/ # deroule, epreuve, preparation, expose, entretien, criteres, relances
  terminale/maths/programme.json      # 205 lignes du BO (bo-m-…)
  terminale/physique-chimie/programme.json  # 331 lignes du BO (bo-pc-…, dont bo-pc1-…)
  terminale/maths/annales.json        # index des sujets 2021-2026
  terminale/<matiere>/chapitres/<slug>/  # 7 fichiers JSON : meta, notions, cours, memo,
                        # exercices, flash (questions éclair), type-bac
schemas/                # JSON Schema (Ajv), par domaine
src/
  lib/spaces.ts         # REGISTRE DES ESPACES (années, matières, outils, navigation)
  lib/themes.ts         # REGISTRE DES THÈMES (5 thèmes, variables CSS)
  lib/terminale/        # chargeur + indexer + validate + progression + reponses + entrainement
  components/terminale/ # BlocCours (16 types), QuestionVerifiable, AideQuestion, runners…
  components/           # formulary, automatisms, exercises, exam, math, grand-oral, français
  routes/               # premiere/, chapter/, terminale/MatiereAccueil/Chapitre/, outils/
  stores/               # Zustand : maths, français, grand-oral, simulateur, terminale
scripts/
  verify.mjs            # LA vérification : typecheck + tests + validate-content + build
  couverture-terminale.mjs  # couverture d'un chapitre face au programme et charte
  controle-rendu.mjs    # capture du rendu (Chromium, clair/sombre, 1280/390 px)
  controles-mecaniques.mjs # défauts simples AVANT relecture
  programme-conforme.mjs    # vérifier programme.json = BO mot à mot
  contexte-chapitre.mjs     # fiche de lecture pour agents tle-*
tests/
  fixtures/terminale/   # chapitre-témoin (maths, physique-chimie) : données d'essai seulement
```

## Points d'entrée
- **Maths première** : `/new-chapter <slug>` → workflow 2 passes (chapter-author → pedagogical-reviewer)
- **Terminale (maths, physique-chimie)** : lire `chantiers/terminale/README.md` + `.claude/skills/terminale-charte/SKILL.md` ; `/tle-chapitre <matiere> <slug>` (agents `tle-*`)
- **Vérifier un chapitre terminale** : `node scripts/couverture-terminale.mjs <matiere> <slug>`
- **Français première** : lire `docs/volet-francais.md` ; `/new-module-francais`
- **Ajouter une matière** : entrée `SPACES` (`src/lib/spaces.ts`) + routes (`App.tsx`)
- **Coefficient du bac** : `content/bac/coefficients.json` (source unique, sources citées)
- **Grand oral** : contenu dans `content/terminale/grand-oral/` (réglementaire sourcé / méthode / personnel, jamais mélangés)
- **Fin de session** : `/bilan` (récap) + `/handoff` (prépare reprise)

## Flux de données
JSON de contenu → `content-loader` (+ Ajv `validate.ts`) → stores Zustand → runners React.
Progression en localStorage : `bms-2026-*` (maths) / `bfr-2026-*` (français) / `btl-2027-*` (simulateur) / `bgo-2027-*` (grand oral) / `btm-2027-*`, `bpc-2027-*` (terminale) — ne jamais croiser.

## Commandes
- Dev : `npm run dev` (ou `npm run dev:temoin` pour chapitre-témoin terminale) · Tests : `npm run test` · Typecheck : `npm run typecheck`
- **Vérif complète : `node scripts/verify.mjs`** (`--quick` = sans build)
- Déploiement : merger sur `main` (Pages via deploy.yml)

## Pièges
- **Contenu pédagogique obligatoirement par les 2 passes** : maths première (chapter-author → pedagogical-reviewer) ; terminale (tle-architecte → tle-auteur-* → tle-relecteur → tle-eleve-testeur) ; français (french-content-author → french-reviewer)
- Pages HTML du ministère (education.gouv.fr, éduscol) : 403 en cloud ; ses PDF passent → `docs/sources-officielles.md`
- Première : hors-programme interdit (ln, intégrales…) ; tout calcul **sans calculatrice**. Ces règles ne valent **pas** pour la terminale (charte).
- KaTeX seulement (pas de `\require`, pas de macros) ; LaTeX dans les chaînes JSON (`$...$`)
- Aucun coefficient du bac en dur dans un composant : tout vient de `content/bac/coefficients.json`
- Anciennes adresses (`/chapitre/*`, `/bac-blanc`) redirigées dans `App.tsx` — ne pas les supprimer
- Reformuler un texte de `content/bac/` ou grand oral : `node scripts/faits-inchanges.mjs` doit répondre « Aucun fait modifié »
- Chapitre-témoin (`tests/fixtures/terminale/`) n'entre jamais dans le site ; `verify.mjs` le refuse
- TS strict + `noUncheckedIndexedAccess` : accès indexés retournent `T | undefined`
- Le volet français ne touche JAMAIS au localStorage maths (`bms-2026-*`)
