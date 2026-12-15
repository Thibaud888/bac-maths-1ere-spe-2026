# Backlog

> 1 item = 1 session Claude (issue labellisée `claude` ou session Cloud) = 1 PR.
> Cocher + lien PR quand c'est mergé. `/dispatch` (claude-ops) lit ce fichier.
> Réserve détaillée : `.claude/figures-courbes-roadmap.md` (figures/lecture graphique par chapitre).

- [x] Exercices de lecture graphique dérivation `c-derivation-013` + `c-derivation-014` — specs
  complètes dans `.claude/figures-courbes-roadmap.md` §1 (parabole avec tangente, cubique) ;
  workflow 2 passes obligatoire (chapter-author → pedagogical-reviewer). DoD :
  `node scripts/verify.mjs` passe (validation contenu incluse).
  Déjà livré par la PR #16 (2026-05-12, `feat(derivation): exercices de lecture graphique`) ;
  contenu conforme aux specs vérifié en session #57, `node scripts/verify.mjs` OK. PR : #58.
- [x] Automatismes de lecture graphique dérivation (3 items : signe de f', intervalle de
  décroissance, f(x) ≥ g(x)) — specs dans le roadmap §1. DoD : verify passe, 2 passes respectées. ⚠️ Recadré le 2026-07-17 : « signe de f' » et « intervalle de décroissance » existent déjà (2 derniers items de `content/chapters/derivation/automatisms.json` + figures) — ne reste que l'automatisme f(x) ≥ g(x) (lecture graphique de comparaison) et sa figure.
  Livré par la PR #60 (2026-07-19) : `a-deriv-graph-comparaison-fg` + figure
  `public/figures/derivation/comparaison-courbes-fg.svg` (parabole $f(x)=x^2-x-1$ vs droite
  $g(x)=1$), workflow 2 passes respecté (PASS pedagogical-reviewer).

## Terminale, outils et mode d'emploi (ouvert le 2026-09-22)

- [x] Réorganiser le site pour accueillir la terminale — une seule barre de navigation groupée
  par année (première et terminale au même rang), repliable ; adresses `/terminale/*`,
  `/premiere/*`, `/simulateur`, `/le-bac` avec redirection des anciennes ; pages de terminale et
  d'outils créées à vide. Registre des espaces dans `src/lib/spaces.ts`.
  DoD : `node scripts/verify.mjs` OK, 77 tests. Session du 2026-09-22.
- [x] Remettre le site en ligne — la publication automatique échouait depuis juillet :
  `npm ci` refusait de s'installer, `package-lock.json` étant incomplet (paquet `esbuild` et ses
  binaires par plateforme absents du verrou). Lock régénéré (ajouts seuls, aucune version
  changée) ; les étapes du workflow rejouées à l'identique en local passent.
  DoD : run « Deploy to GitHub Pages » vert sur `main`. Session du 2026-09-22.
- [x] Ne plus épuiser les crédits gratuits de Netlify — la copie de test sur Netlify, inutilisée,
  se republiait à chaque mise à jour du site (15 crédits sur 300 par mois à chaque fois) ; le
  site en ligne reste celui de GitHub Pages. `netlify.toml` : `ignore = "exit 0"` annule tout
  build Netlify. Pour couper net côté Netlify : Site configuration → Build & deploy → « Stop
  builds », ou supprimer le site. Fait le 2026-09-29.
- [ ] Valider aussi le contenu français à la publication — le workflow `deploy.yml` lance
  `validate-content.mjs` mais pas `validate-francais.mjs` : un contenu français invalide
  passerait en ligne. DoD : étape ajoutée au workflow, run vert.
- [x] Remplir la page « Le bac, mode d'emploi » — ce qui compte et combien : épreuves, contrôle
  continu, coefficients, calendrier, mentions, options. Chaque chiffre rattaché à sa source
  officielle (education.gouv.fr, éduscol) ; le tableau des coefficients du dépôt
  `notes-bac-visualisateur` sert de point de départ (déjà vérifié).
  DoD : page `/le-bac` complète, sources citées, `node scripts/verify.mjs` OK.
  Livré le 2026-09-22 : contenu en JSON sous `content/bac/` (coefficients, épreuves,
  calendrier, mentions, sources), schémas `schemas/bac/`, chargeur `src/lib/bac-content.ts`.
  `coefficients.json` est la source unique des 104 coefficients — le simulateur la lira.
  Calendrier 2027 pris au BO spécial n° 2 du 25 août 2026 ; aucune date non publiée inventée
  (la partie pratique de physique-chimie reste en « printemps 2027 »). Profil confirmé avec
  Thibaud : musique suivie en terminale seulement, d'où un total de 104 et non 106.
  `node scripts/verify.mjs` OK, 88 tests (77 de référence + 11 nouveaux). PR : #72.
- [x] Reprendre le simulateur de moyenne dans le site — l'outil existait dans le dépôt
  `notes-bac-visualisateur` (HTML/CSS/JS purs, ~600 lignes, zéro dépendance) ; refait en React
  dans `/simulateur` plutôt qu'intégré tel quel.
  Livré le 2026-09-22 : moteur testé `src/lib/simulateur.ts` (découpe `coefficients.json` en
  21 notes réglables — une par épreuve, une par année pour le contrôle continu), store
  `btl-2027-simulateur`, écran avec curseurs + cadenas, camembert SVG fait main et leviers.
  Aucun coefficient en dur : le seul attribut qui manquait (`domaine`) a été ajouté au schéma
  `schemas/bac/coefficient.schema.json`. Laissés de côté pour l'instant : treemap, radar,
  partage par lien `#s=`, impression PDF (voir `chantiers/simulateur-de-moyenne.md`).
  `node scripts/verify.mjs` OK, 121 tests (88 de référence + 33 nouveaux). PR : #73.
- [ ] Compléter le simulateur de moyenne — ce que la v1 n'a pas repris de l'ancien outil :
  partager une simulation par lien (`#s=<base64>`), l'imprimer en PDF, et deux autres façons de
  voir la même répartition (treemap par matière, radar par domaine). À faire seulement si
  Thibaud en a l'usage — lui demander avant d'ouvrir le chantier.
  DoD : fonctions choisies livrées, `node scripts/verify.mjs` OK.
- [x] Rendre le site général et intégrer les retours de relecture du 2026-09-23 — l'onglet
  porte le nom de la page ouverte, plus d'année ni d'élève dans les textes, phrases d'accroche
  inutiles retirées, un seul bouton pour replier le menu, mentions en version courte, camembert
  du simulateur toujours visible, notes figées grisées.
  Détail : `SITE_NAME` + `pageTitle()` dans `src/lib/spaces.ts` (titre d'onglet tiré du fil
  d'Ariane) ; années retirées de `YEARS` ; badges « Session 2027 » retirés ; « Pour lui… » →
  « Exemple : … » dans `coefficients.json`, pastille « ton cas » → « selon le profil » ; le
  bouton « Menu » du bandeau n'apparaît que barre repliée ; `<main>` ne défile plus lui-même
  (la fenêtre défile, d'où le `sticky` du simulateur) ; simulateur en deux colonnes à partir
  de `xl` (camembert collant), bandeau réduit collant en dessous ; lignes partagées nommées
  « — moyenne de première / de terminale » (`nomLigne`). Mentions : échelle d'une ligne,
  placée après les options, tirée de `mentions.json`. Déploiement : le chemin du site suit le
  nom du dépôt. `node scripts/verify.mjs` OK, 155 tests (152 + 3). PR : #77.
- [x] Deuxième relecture du 2026-09-23 : alléger « Le bac » et le grand oral, régler le
  simulateur — « Le bac » sans les chiffres d'ouverture ni « La note finale » ; vrai sommaire
  numéroté (aussi sur le grand oral) ; simulateur en deux moitiés avec séparation à glisser,
  sans la liste par domaine, détail d'une part affiché dès le survol ; grand oral sans phrases
  d'accroche, bloc « Quand / Combien » réduit, sources numérotées en bas de page, « Conseil
  pratique » au lieu de « Conseil — pas une règle » ; changer de page ramène en haut.
  Détail : `components/shared/Sommaire.tsx` et `Sources.tsx` (`SourcesNumerotees`, `Refs`,
  `ListeSources`, partagés par `/le-bac` et le grand oral ; `SourcesCitees` supprimé) ;
  `largeurPanneau` (30–70 %, 50 par défaut) dans `btl-2027-simulateur` ; bulle de survol
  dessinée dans `Repartition.tsx` au lieu du `<title>` SVG (délai du navigateur) ;
  `window.scrollTo(0, 0)` au changement de `pathname` dans `AppLayout`.
  `node scripts/verify.mjs` OK, 159 tests (155 + 4). PR : #78.
- [x] Troisième relecture du 2026-09-23 : réordonner « Le bac » et épurer « L'épreuve » du grand
  oral — « Les options » juste après le contrôle continu ; sur « L'épreuve », case du
  coefficient retirée, « préparation » avant « face au jury », plus d'appels [n] dans le corps
  (liste des sources gardée en bas).
  Détail : prop `appels` de `FicheGrandOral` (vrai par défaut, faux sur « L'épreuve ») ;
  `DerouleFrise` sans appels. `node scripts/verify.mjs` OK, 159 tests. PR : #79.
- [x] Quatrième relecture du 2026-09-24 : alléger encore le grand oral et « Le bac » — plus de
  renvois [1] dans les titres et le texte des pages « Préparation », « Exposé » et
  « Entretien » (la source reste en bas de page) ; « Le bac » sans le bloc « La spécialité
  arrêtée pèse lourd ».
  Détail : `appels={false}` sur `FicheGrandOral` dans les trois pages, `Refs` retiré de
  `TempsOfficiel` (`ExposePage`). `node scripts/verify.mjs` OK.
- [x] Rendre « Le bac » et le grand oral plus lisibles, surtout sur ordinateur — l'essentiel
  en tête de chaque page, sommaire à droite qui suit la lecture, doublons retirés, mots
  techniques expliqués, apostrophes harmonisées ; aucun fait modifié.
  Détail : gabarit `components/shared/PageLongue.tsx` (sommaire collé à droite dès `xl`,
  section en cours surlignée) et `Essentiel.tsx` ; « Le bac » : « L'essentiel » réduit à la
  barre des 104 coefficients (une case par matière, bulle au survol ou au toucher qui nomme
  la matière — retour de Thibaud du 2026-09-23), épreuves en grille, tableaux première / terminale avec total, section
  « Les coefficients » retirée (elle recopiait les tableaux), calendrier en frise par phase,
  échelle des mentions proportionnelle de 0 à 20 ; grand oral : barre du temps
  (`BarreDuTemps.tsx`, lue dans `deroule.json`), déroulé avec les minutes en regard, fiches
  « texte officiel » et « conseil pratique » côte à côte, relances en deux colonnes, les deux
  questions côte à côte. `lib/typographie.ts` à l'affichage (JSON inchangé sur ce point) ;
  sept explications de mots ajoutées dans le JSON (académie, second groupe, descriptif,
  aménagement, adossées, professeur-documentaliste, note de service) et le renvoi cassé
  « voir plus haut » réparé. Garde-fou `scripts/faits-inchanges.mjs` : « Aucun fait modifié »
  sur 97 entrées. Les 7 faits signalés faux par la vérification (PR #76) sont laissés tels
  quels : leur correction est prévue par les items que cette PR ajoute au backlog.
  `node scripts/verify.mjs` OK, 165 tests (159 + 6). PR : #80.
- [x] Ajouter la page « Exposé » au grand oral, entre la préparation et l'entretien — les
  règles de ces minutes face au jury, puis comment les tenir : la première minute, garder le
  fil, tenir le temps, trou de mémoire et trac, conclure et passer à l'échange.
  Détail : `content/terminale/grand-oral/expose.json` (6 fiches `go-exp-*` : une
  réglementaire sourcée, `go-exp-salle` — support non évalué, de quoi écrire, tableau, aucun
  autre matériel —, cinq de méthode) ; section `expose` ajoutée au schéma `fiche`, aux types,
  au chargeur et à `validate-content.mjs` ; page `ExposePage.tsx` sur le gabarit `PageLongue`
  (durée et règles de l'exposé relues dans `deroule.json`, jamais recopiées) ; onglet dans
  `GRAND_ORAL_SECTIONS` ; un lien vers la fiche d'un autre onglet descend jusqu'à elle
  (`AppLayout`). Règles vérifiées sur les extraits du texte officiel relevés par la
  vérification (#76) : education.gouv.fr est bloqué par le réseau de cette session.
  `node scripts/verify.mjs` OK, 169 tests (165 + 4). PR : #81.
- [x] Choisir l'apparence du site parmi cinq thèmes — en plus de clair et sombre : « Papier »
  (crème, encre brune, police de livre), « Tableau » (vert tableau d'école, texte couleur craie)
  et « Lavande » (pastel, formes arrondies). Le bouton du bandeau ouvre la liste (nom et vignette de
  chaque thème, sans description — retour de Thibaud) ; le choix est gardé d'une visite à l'autre.
  Détail : registre `src/lib/themes.ts` ; gris `slate-*`, `white`, `font-sans` et arrondis
  `rounded-*` lus dans des variables CSS (`tailwind.config.js`), redéfinies par thème dans
  `src/index.css` — aucun composant retouché ; les thèmes sombres posent aussi la classe
  `dark`. `ThemePicker.tsx` remplace le bouton soleil/lune ; `setTheme` remplace `toggleTheme`
  (valeurs `light`/`dark` déjà enregistrées dans `bms-2026-app` inchangées) ; thème posé avant
  le premier rendu (`main.tsx`) ; `color-scheme: dark` pour les contrôles natifs en sombre.
  Relu en captures (accueil, le bac, simulateur, formulaire, exercices, bac blanc, grand oral,
  fiches de français, sélecteur sur ordinateur et téléphone).
  `node scripts/verify.mjs` OK, 177 tests (169 + 8). PR : #83.
- [x] Laisser les sessions ouvrir le site du ministère — le 2026-09-23, le réseau de la session
  a refusé `www.education.gouv.fr` (proxy : CONNECT refusé, politique de l'environnement) ;
  la page « Exposé » a dû être vérifiée sur les extraits relevés par la vérification (#76).
  À faire par Thibaud (en cours depuis le 2026-09-24) : menu de l'environnement dans la
  barre de titre → Edit → accès réseau → **Personnalisé**, cocher la case qui garde la liste
  par défaut (« Also include default list of common package managers ») pour conserver les
  sites de confiance, puis une adresse par ligne : `*.education.gouv.fr` (ministère et
  éduscol), `*.legifrance.gouv.fr`, `*.apmep.fr` et `*.labolycee.org` (sujets de bac passés
  de maths et de physique-chimie). La recherche web marche déjà sans ce réglage ; c'est
  l'ouverture des pages qui était bloquée. Le réglage vaut pour les **nouvelles** sessions.
  DoD : une session ouvre `https://www.education.gouv.fr/bo/2026/Special4/MENE2622694N`.
  Constat du 2026-09-24 (session du référentiel maths) : le réglage marche — le proxy laisse
  passer —, mais c'est désormais **le site** qui refuse la machine Cloud (page Cloudflare
  « Sorry, you have been blocked », code 403) sur les pages HTML `education.gouv.fr/bo/…`,
  `eduscol.education.gouv.fr/` et `legifrance.gouv.fr` ; aucun réglage de l'environnement n'y
  peut rien. Les **PDF** passent : `education.gouv.fr/sites/default/files/…`,
  `cache.media.education.gouv.fr/…`, `eduscol.education.gouv.fr/sites/default/files/…` ;
  `apmep.fr` répond aussi. Contournement utilisé : le PDF du Bulletin entier (sommaire →
  numéro de page). Refusés par la politique réseau : `enseignementsup-recherche.gouv.fr`,
  sites d'académie (`ac-*.fr`).
  Clos au bilan du 2026-09-24 : le but (lire les textes officiels depuis une session) est
  atteint par les PDF ; la page HTML de la DoD reste refusée par le site, sans remède côté
  environnement. Textes de lancement à jour : `chantiers/terminale/reprise-phase-1.md`.
  Marche à suivre écrite pour toutes les sessions (2026-09-24, choix de Thibaud) :
  `docs/sources-officielles.md` — sujets de bac via APMEP / Labolycée, textes réglementaires
  sur le PDF officiel, sinon fournis par Thibaud (texte collé ou PDF dans
  `docs/textes-officiels/`) ; renvois dans CLAUDE.md § 0, MAP.md, `annales-indexeur`.
  `node scripts/verify.mjs` OK. PR : #89.
- [ ] Décider s'il faut un référentiel du grand oral avant d'ajouter d'autres conseils —
  CLAUDE.md § 4.3 : si le contenu « méthode » du grand oral prend de l'ampleur, écrire d'abord
  un skill « grand oral » et repasser au workflow 2 passes. Depuis #81, trois pages de méthode
  (préparation, exposé, entretien). À trancher par Thibaud. DoD : décision notée dans
  CLAUDE.md § 4.3 (skill écrit, ou statu quo confirmé).
- [ ] Donner au dépôt un nom général (proposé : « revisions-bac ») — à faire par Thibaud dans
  GitHub (Settings → General → Repository name) : l'outil de session ne sait pas renommer un
  dépôt. La mise en ligne suit le nouveau nom seule (`deploy.yml` lit le nom du dépôt), mais
  l'adresse du site change (`…github.io/revisions-bac/`) et les anciens favoris ne suivent pas.
  Ensuite : remplacer l'ancien nom dans README, MAP, CLAUDE, `package.json`,
  `playwright.config.ts`. DoD : site en ligne à la nouvelle adresse.
- [x] Remplir les cinq pages du grand oral — l'épreuve, les deux questions, la préparation,
  l'entretien, l'oral blanc minuté. Le simulateur de l'oral de français sert de base pour l'oral
  blanc. Contenu réglementaire pris sur les textes officiels de la session 2027.
  DoD : pages complètes, `node scripts/verify.mjs` OK.
  Livré le 2026-09-22 : les cinq pages n'affichent plus le gabarit vide. Contenu sous
  `content/terminale/grand-oral/` (déroulé minuté, fiches, critères du jury, relances), schémas
  `schemas/grand-oral/` (fiche = jumelle de `oral-fiche`, avec `nature` et `sources`), chargeur
  `src/lib/grand-oral-content.ts` qui relit `content/bac/` (coefficient 8, période, sources)
  sans rien recopier. Méthode traitée comme `content/bac/` sans les deux passes (choix de
  Thibaud). « Mes 2 questions » est un cadre que l'élève remplit (rien d'inventé) ; oral blanc
  propre au grand oral (tirage, minuteur 20 + 10 + 10 lu dans `deroule.json`, relances,
  auto-évaluation sans points). Persistance `bgo-2027-grand-oral`, isolation vérifiée dans
  Chromium. `node scripts/verify.mjs` OK, 152 tests (121 de référence + 31 nouveaux). PR : #75.
- [x] Relire la page « L'épreuve » du grand oral sur le texte intégral du Bulletin officiel —
  la session du 2026-09-22 n'a pas pu ouvrir education.gouv.fr (les pages HTML refusent les
  sessions cloud ; le PDF du Bulletin passe, `docs/sources-officielles.md`) : chaque affirmation
  vient d'extraits du texte `s-grand-oral` obtenus par moteur de recherche et recoupés. À confirmer sur le texte : la place du projet d'orientation dans
  l'exposé (la page n'en fait pas une règle), et le contenu de la grille indicative (annexe,
  non reproduite). DoD : fiches `content/terminale/grand-oral/epreuve.json` et `deroule.json`
  conformes au texte, `node scripts/verify.mjs` OK.
  Relu le 2026-09-23 sur le texte intégral (BO spécial n° 4 du 17 septembre 2026, annexe 1
  comprise) : rapport [`chantiers/verification-contenu-bac-2027.md`](chantiers/verification-contenu-bac-2027.md),
  n° 69 à 88. Le projet d'orientation n'apparaît plus dans le texte ; la grille compte cinq
  rubriques et quatre niveaux, sans points. Les écarts sont devenus les items ci-dessous.
  `node scripts/verify.mjs` OK, 152 tests. PR : #76.

## Terminale : maths et physique-chimie (cadré le 2026-09-24)

> Plan directeur : `chantiers/terminale/README.md` · règles : `.claude/skills/terminale-charte/SKILL.md`
> · procédure d'un chapitre : `/tle-chapitre`. Les phases 1 et 2 peuvent tourner en parallèle.

- [x] Cadrer les espaces maths et physique-chimie de terminale — ce que l'élève y trouvera
  (cours, exercices en trois marches, type bac, mémo), comment l'important passe devant, et
  comment les prochaines sessions les rempliront. Aucun contenu écrit.
  Détail : plan directeur `chantiers/terminale/README.md` ; découpage proposé
  `chantiers/terminale/chapitres-maths.md` (15 chapitres) et `chapitres-physique-chimie.md`
  (16 chapitres), priorités estimées ; charte `.claude/skills/terminale-charte/SKILL.md`
  (modèle de données, blocs de cours, marches, priorités 3/2/1 et quotas, couverture du
  programme, règles des pages) ; agents `tle-architecte`, `tle-auteur-cours`,
  `tle-auteur-exercices`, `tle-auteur-bac`, `tle-relecteur`, `tle-eleve-testeur`,
  `annales-indexeur` ; commande `/tle-chapitre` ; CLAUDE.md § 14, MAP.md.
  `node scripts/verify.mjs` OK. Session du 2026-09-24. PR : #85.

**Phase 1 — les fondations** (dans de nouvelles sessions ; textes officiels lus sur les PDF
du ministère, voir `docs/sources-officielles.md` ; textes à coller prêts dans
`chantiers/terminale/reprise-phase-1.md`)

- [x] (P1) Écrire la liste officielle de ce qu'il faut savoir en maths de terminale — référentiel :
  skill `bac-maths-terminale-2027` (format de l'épreuve 2027 relevé dans la note de service
  de septembre 2026, liste hors programme, notations) + `content/terminale/maths/programme.json`
  (texte exact du BO spécial n° 8 du 25 juillet 2019, une ligne = un identifiant `bo-m-…`
  rattaché à un chapitre ou au chapitre transverse `methodes-maths`, `exigible: false` pour
  les approfondissements possibles) + son schéma ; relève aussi le programme évalué à
  chaque session depuis 2021 (mars 2021-2023 : parties exclues) et tranche le logarithme
  décimal (dans le programme de spécialité ou non). Confirme ou corrige
  `chantiers/terminale/chapitres-maths.md`. Prérequis : accès réseau au site du ministère
  (item plus haut). DoD : `programme.json` validé, `node scripts/verify.mjs` OK.
  Fait le 2026-09-24, tout depuis les PDF officiels (les pages HTML du BO sont refusées, voir
  l'item réseau) : skill `.claude/skills/bac-maths-terminale-2027/` ; `programme.json` =
  205 lignes (173 exigibles, 32 approfondissements), texte relu sur l'image des pages pour
  les formules ; schéma `schemas/terminale/programme.schema.json` ; garde-fou
  `scripts/programme-conforme.mjs` (mot à mot contre l'extraction du BO gardée dans
  `texte-officiel/`, branché dans `validate-content.mjs`). Établi : programme de 2019 en
  vigueur en 2026-2027 ; épreuve 2027 = note MENE2622642N (4 h, quatre exercices de 4 à
  8 points, **calculatrice selon le sujet**, 2 points sur 20 de maîtrise de la langue) ;
  périmètre de 2021, 2022, 2023 relevé, tout le programme depuis 2024 ; **logarithme décimal
  hors programme** ; `chapitres-maths.md` relu (4 corrections, un point à trancher sur
  l'ordre). Au passage : la page demandée pour tester l'accès (MENE2622694N) est la note du
  **grand oral**. `node scripts/verify.mjs` OK. PR : #87.
- [x] (P1) Écrire la liste officielle de ce qu'il faut savoir en physique-chimie de terminale —
  même travail : `bac-physique-chimie-terminale-2027` + `programme.json` (`bo-pc-…`, avec
  capacités expérimentales et numériques, et les acquis de première mobilisables `bo-pc1-…`),
  format de l'écrit et de l'épreuve pratique. DoD : idem.
  Repris des maths : le schéma accepte déjà `bo-pc-` et `bo-pc1-` ; `programme-conforme.mjs`
  sert tel quel (extraction du PDF dans `.claude/skills/bac-physique-chimie-terminale-2027/texte-officiel/programme*.txt`,
  y_tolerance=6 pour garder les indices sur leur ligne ; formules relues sur l'image des
  pages) ; `validate-content.mjs` attend les préfixes `bo-pc-`/`bo-pc1-`. Programme :
  BO spécial n° 8 du 25-7-2019 (PDF complet : `education.gouv.fr/sites/default/files/imported_files/documents/SP8_MENJ_1159506.pdf`) ;
  épreuve 2027 : MENE2622644N dans le PDF du BO spécial n° 4 du 17-9-2026.
  Fait le 2026-09-30, tout depuis les PDF officiels : skill
  `.claude/skills/bac-physique-chimie-terminale-2027/` ; `programme.json` = 331 lignes
  (116 contenus, 117 capacités, 80 expérimentales dont la liste finale de 45, 10 numériques,
  8 mathématiques, 10 acquis de première `bo-pc1-…`), tableaux du BO lus colonne par colonne
  (italique = activité expérimentale), formules relues sur l'image des pages, une ligne en
  écart admis. Établi : programme de 2019 en vigueur (le BO du 2-4-2026 ne change que les
  maths) ; épreuve 2027 = écrit 3 h 30, **trois exercices**, calculatrice selon le sujet,
  2 points de langue, + partie pratique 1 h (note = 0,8 écrit + 0,2 pratique) ; première
  « mobilisable » mais pas « ressort essentiel » ; périmètre 2021, 2022, 2023 relevé, tout
  le programme depuis 2024. `chapitres-physique-chimie.md` relu : 5 corrections, ordre
  `sens-evolution` avant `force-acides-bases` proposé ; charte § 7 corrigée (« 4 à
  10 points » n'est pas dans le texte). Non relu : BO n° 15 du 14-4-2022 (périmètre 2022).
  `node scripts/verify.mjs` OK. PR : #103.
- [x] (P2) Mettre à jour les références officielles des épreuves de spécialité —
  `content/bac/sources.json` : `s-spe-maths` et `s-spe-physique-chimie` pointent vers les notes
  de 2020 ; les notes de service du BO spécial n° 4 du 17 septembre 2026 redéfinissent les
  épreuves à partir de 2027 (physique-chimie : `MENE2622644N` ; maths : `MENE2622642N`,
  relevée dans le référentiel maths § 3). Relire `epreuves.json` sur ces textes ;
  `node scripts/faits-inchanges.mjs` dira ce qui bouge. Déjà vu : `ep-spe-maths` affiche
  « La calculatrice est autorisée. », que le texte ne dit pas (« Le sujet précise si l'usage
  de la calculatrice […] est autorisé ») ; la note de 2026 ajoute 2 points sur 20 de maîtrise
  de la langue. PDF du BO : `education.gouv.fr/sites/default/files/document/20260917boenjsspe4pdf-520753.pdf`.
  DoD : sources à jour, `node scripts/verify.mjs` OK.
  Fait le 2026-09-27 avec les corrections de la vérification : `s-spe-maths` → MENE2622642N,
  `s-spe-physique-chimie` → MENE2622644N, `ep-spe-maths` corrigé sur la calculatrice.
  `node scripts/verify.mjs` OK, 222 tests. PR : #76.

**Phase 2 — la mécanique du site**

- [x] (P1) Préparer les fichiers et les contrôles des chapitres de terminale — `schemas/terminale/*`
  d'après la charte § 3, dont un `figure.schema.json` propre (chemins
  `terminale/<matiere>/<slug>/<nom>`, celui de première n'accepte qu'un niveau) ; chargeur
  `src/lib/terminale/` ; validation dans `validate-content.mjs` ;
  `scripts/couverture-terminale.mjs <matiere> <chapitre> [--partie cours|exercices]`
  (charte § 9.3) ; `scripts/sans-reponses.mjs` (version des exercices sans réponses pour
  l'élève-testeur) ; chapitre-témoin dans `tests/fixtures/terminale/` (jamais dans
  `content/`), chargé en plus par le chargeur **en développement seulement** quand
  `VITE_TEMOIN=1`, pour que les pages puissent l'afficher. N'attend pas le référentiel.
  DoD : `node scripts/verify.mjs` OK, nouveaux tests.
  Livré le 2026-09-24 : onze schémas `schemas/terminale/` (instance Ajv à part : l'`$id`
  `figure.schema.json` reste à la première) ; précisions fixées par les schémas notées en tête
  de la charte § 3. `scripts/lib/terminale.mjs` (lecture, schémas, intégrité : renvois,
  doublons, totaux de points) partagé par `validate-content.mjs` et les deux scripts ;
  `couverture-terminale.mjs` sépare écarts bloquants et avertissements, finit par le tableau
  « compté / plancher » (`--racine`, `--json`) ; `sans-reponses.mjs --sortie`. Chargeur
  `src/lib/terminale/` (`content.ts` : accesseurs, `segmentNotion`, `trierParPriorite` ;
  `indexer.ts` pur et testé). Témoin : `temoin-maths` (les seize types de bloc, les six
  types de réponse), `temoin-methodes-maths` (transverse), `temoin-physique-chimie`
  (expérience, unités) — rapport de couverture vide ; `npm run dev:temoin`. Vérifié : le
  build de production ne contient pas le témoin, même avec `VITE_TEMOIN=1` (nouvelle étape de
  `verify.mjs`). Aucun schéma ni composant de première modifié.
  `node scripts/verify.mjs` OK, 222 tests (177 + 45). PR : #86.
- [x] (P1) Construire les pages « Aperçu » et « Cours » d'un chapitre de terminale — routes
  `/terminale/<matiere>/:slug` et `/cours`, onglets, `sections()` de `tle-maths` et
  `tle-physique-chimie`, **une page par notion** dans le cours (`/cours/<notion>`, sommaire
  des notions, précédente / suivante — charte § 11), rendu de chaque type de bloc
  (charte § 4.2) sur `PageLongue`, dont
  les blocs de code en chasse fixe (jamais passés par le rendu du texte), étiquette de
  priorité, progression par notion (`btm-2027-`, `bpc-2027-`), accueil de la matière, page
  `/terminale/<matiere>/methodes` (chapitre transverse). Mêmes composants pour les deux
  matières. DoD : chapitre-témoin affiché, captures
  relues (clair, sombre, ordinateur, téléphone), `node scripts/verify.mjs` OK.
  Livré le 2026-09-28 : accueil de la matière (`MatiereAccueilPage` : reprendre, incontournables
  à revoir, chapitres par domaine avec anneau de maîtrise ; page d'attente tant qu'aucun
  chapitre n'est écrit) ; cadre d'un chapitre (`routes/terminale/chapitre/ChapitreLayout`,
  onglets Aperçu · Cours, `/methodes` pour le transverse) ; Aperçu (l'essentiel, où en est
  l'élève, carte des notions par priorité, « ce que le bac demande », rappels) ; une page par
  notion (`CoursPage`, `/cours` seul = dernière lue), sommaire des notions à droite ; rendu des
  seize blocs (`components/terminale/BlocCours`), questions vérifiables
  (`QuestionVerifiable`, logique `lib/terminale/reponses.ts`) ; progression par notion
  (`lib/terminale/progression.ts`, seuils réglables) dans `btm-2027-progression` /
  `bpc-2027-progression`. Barre latérale et fil d'Ariane alimentés par le contenu. Les gabarits
  partagés (`PageLongue`, `Sommaire`, `Essentiel`) acceptent les accents bleu et violet ;
  première inchangée. « Réviser l'essentiel » mène pour l'instant au cours du premier
  incontournable non maîtrisé (le mémo le remplacera). Captures relues (clair, sombre,
  1280 px, 390 px). `node scripts/verify.mjs` OK.

- [x] (P1) Construire les pages d'entraînement : exercices, type bac, mémo — trois marches
  filtrables par notion ; réponses vérifiables (QCM, vrai-faux, numérique avec unité, remise
  en ordre, auto-évaluation) ; indices + « revoir le cours » ; type bac (réutilise
  `ExamRunner`, `Timer`) ; mémo et questions éclair (`FormulaCard`, `QcmRunner`) ; états de
  maîtrise (logique pure testée). Première inchangée. DoD : idem.
  Livré le 2026-09-28 : onglets Exercices · Type bac · Mémo (« Méthodes » sans type bac).
  Exercices : trois marches filtrables par marche et par notion (`?niveau=&notion=`, gardé
  dans l'adresse d'un exercice), incontournables d'abord, carte avec durée, calculatrice et
  état ; un exercice par page (`/exercices/<num>`, précédent / suivant) : réponses
  vérifiables corrigées tout de suite (`pourquoiFaux`, unités), indices progressifs avec
  « revoir le cours », solution, erreur fréquente, auto-évaluation réussi / à moitié / raté ;
  résultat de l'exercice = moyenne des questions (`lib/terminale/entrainement.ts`, testé),
  enregistré dans la progression. Type bac : barème par (sous-)question, chronomètre
  facultatif (`Timer` de première), « ce qu'attend le correcteur », points estimés, source
  citée. Mémo : cartes par priorité, détaillé / simplifié ; « Teste-toi » : questions éclair
  une par une, premier essai compté. Les runners de première ne sont pas réutilisés tels
  quels (ils écrivent dans `bms-2026-progress` et n'ont que deux niveaux d'auto-évaluation) :
  composants propres sous `components/terminale/`, `Timer` réutilisé. « Réviser l'essentiel »
  mène au mémo ; fin de chaque notion du cours : « S'entraîner sur cette notion ».
  `node scripts/verify.mjs` OK (262 tests).

**Phase 3 — les chapitres pilotes**

- [ ] (P1) Écrire le premier chapitre de maths, pour valider la méthode — Thibaud a choisi
  **Dénombrement** (2026-09-28). `/tle-chapitre maths denombrement`, partie cours puis partie
  exercices ; Thibaud relit, la charte est ajustée à la suite ; la session ajoute ici un item
  par chapitre suivant. DoD : chapitre fini au sens de la charte § 9, retours de Thibaud notés
  dans la charte. Encore à trancher (`chapitres-maths.md`, fin) : l'espérance de la loi
  binomiale est au ch. 15, loin du ch. 11.
  - [x] Dénombrement : le cours — 5 notions (priorités mesurées : combinaisons incontournable,
    principes et problèmes fréquents, permutations et triangle de Pascal plus rares), 65 blocs,
    8 cartes de mémo ; relecteur PASS au 3e tour, élève-testeur (1 bloquant corrigé) ;
    couverture « cours » sans écart. Charte : « ce que le bac demande » sans affirmation de
    vrai-faux ; `CarteMemo` affiche l'image mentale en texte. PR : #96.
  - [x] Dénombrement : les exercices — 29 exercices (14 Comprendre, 11 S'entraîner,
    4 Approfondir), 15 questions éclair, 4 exercices type bac (22 points, 3 adaptés d'annales
    citées, 1 original) ; tous les planchers atteints, un exercice par algorithme (lignes 14
    à 16). Type bac limité au dénombrement, à la première et aux Méthodes (les autres chapitres
    de terminale ne sont pas écrits). Relecteur PASS au 2e tour (exercices et type bac),
    élève-testeur (2 bloquants corrigés). Couverture « exercices » sans écart. PR : #97.
  - [x] Faire relire le chapitre Dénombrement par Thibaud — relu le 2026-09-29 (« bien dans
    l'ensemble »), neuf retours, notés dans la charte et répartis en trois items :
    - [x] Retouches de l'interface des chapitres — onglet Mémo juste après le Cours ; cartes
      du mémo en couleur (une par genre), simplifiées à la première visite ; questions
      éclair déplacées dans l'onglet Exercices (`/exercices/eclair`) ; « Voir la réponse »
      après le dernier indice (tout de suite dans les « vérifie » et les questions éclair) ;
      la phrase « Tombé dans n sujets… » n'est plus répétée (une note par aperçu). En
      passant : le lien « Revoir le cours » rend les formules de son titre. PR : #98.
    - [x] Une page d'aperçu plus claire — « L'essentiel : le chapitre en trois idées »
      (chaque idée : un titre court et une phrase, `meta.essentiel` en objets) ; les notions
      en parcours dans l'ordre du cours, chacune avec ce qu'elle apprend à faire (nouveau
      champ `resume`, obligatoire) et un exemple de question de bac ; la question de loi
      binomiale (« 10 tirages avec remise ») retirée de « ce que le bac demande ». Charte
      § 3.3, § 3.4, agent `tle-architecte`. PR : #100.
    - [x] Plus d'indices dans les exercices, même en « Comprendre » — charte § 6 et § 7
      (2 en Comprendre, 3 ou 4 en S'entraîner et Approfondir, 1 ou 2 par élément noté du
      type bac ; aucun ne donne la valeur à saisir) ; schéma à 4 indices au plus ;
      `couverture-terminale.mjs` contrôle aussi le type bac ; agents `tle-auteur-*` et
      `tle-relecteur` ; Dénombrement : 278 indices en exercices, 63 en type bac. PR : #101.
  - [x] Cours du Dénombrement : les deux remarques de l'élève-testeur — la section Pascal
    enchaîne deux démonstrations et un programme sans pause (placer le vérifie l-065 entre
    les deux) ; l-020 annonce 0! = 1 par une égalité pas encore vue.
    Fait le 2026-09-30 : l-065 placé entre les deux démonstrations de la relation de Pascal ;
    l-020 pose la convention sans justification, l-021 l'explique en conclusion (cas k = n,
    borne de la simplification ramenée à k ≤ n − 1).
  - [ ] Quand un chapitre ultérieur est écrit (loi binomiale, limites, logarithme), remettre
    dans le type bac de Dénombrement les questions retirées des sujets adaptés (voir les notes
    `adaptation` de `type-bac.json`). Maintenant possible : loi binomiale (2026-10-23),
    limites et logarithme sont écrits.
- [ ] (P1) Écrire le premier chapitre de physique-chimie, pour valider la méthode — même
  chose, sur le chapitre que Thibaud désigne (par défaut `acides-bases`). DoD : idem.
  - [x] Acides, bases et pH : le cours — 4 notions (réaction acide-base et pH
    incontournables, couples usuels et espèce amphotère fréquents ; priorités estimées, pas
    encore d'annales de physique-chimie), 49 blocs dont 10 exemples, 9 « vérifie », une
    expérience (pH de l'acide chlorhydrique dilué 10 fois de suite) et 2 schémas de Lewis en
    SVG ; 7 cartes de mémo. Le logarithme décimal, jamais vu en maths, est expliqué dans la
    notion pH. Relecteur PASS au 1er tour, puis au 2e après retouches ; élève-testeur
    (1 bloquant corrigé : pourquoi [H₃O⁺] = c pour l'acide chlorhydrique seulement).
    Couverture « cours » sans écart. Fait le 2026-10-01. PR : #105.
  - [x] Acides, bases et pH : les exercices — 28 exercices (12 Comprendre, 13 S'entraîner,
    3 Approfondir), 16 questions éclair, 4 exercices type bac originaux (24 points ; deux
    sans calculatrice, deux avec ; deux questions de résolution de problème). Tous les
    planchers atteints ; le pH est au plafond (exemples, « vérifie », marche 2). Relecteur :
    PASS au 2e tour, puis 1 bloquant au 3e tour après les corrections de l'élève-testeur
    (l'exemple l-050 du cours reprend les nombres de tb-001 q4) : **laissé tel quel, choix
    de Thibaud** (2026-10-05). Élève-testeur : marche Comprendre réussie avec le seul cours ;
    2 bloquants corrigés (calcul sans calculatrice montré dans le cours, l-050 et l-051, et
    entraîné en x-028 ; signe du pourcentage de x-025 q5). Couverture complète sans écart.
    Fait le 2026-10-05. PR : #106.
  - [x] Cours Acides, bases et pH : trois retouches de style laissées par le relecteur — l-035
    et la carte `m-acides-bases-amphotere`, l-008, `alt` des figures l-021 et l-023. Fait
    le 2026-10-05, relu (PASS). PR : #106.
  - [ ] Faire relire le chapitre Acides, bases et pH par Thibaud — premier chapitre de
    physique-chimie complet ; ses retours vont dans la charte (comme pour Dénombrement).
  - [ ] Acides, bases et pH : petites redites signalées par le relecteur, non bloquantes — le
    « vérifie » l-051 (pH 3,30 → 5,0 × 10⁻⁴) reprend x-006 q1 ; x-003 et tb-002 q1a ont la
    même réaction ($\mathrm{NH_4^+}$ + $\mathrm{HO^-}$) ; x-020, marche « S'entraîner »
    assez chargée (réaction, tableau d'avancement, mélange, pH). À reprendre avec
    `tle-auteur-exercices` / `tle-auteur-cours` puis `tle-relecteur` si Thibaud le juge utile.
  - [ ] Quand la page « Méthodes » de physique-chimie est écrite : n'expliquer le logarithme
    décimal qu'une fois — aujourd'hui dans la notion pH d'`acides-bases` (l-038, l-039) ;
    garder ce bloc et y renvoyer, ou l'inverse avec un `rappel`.
- [x] (P2) Montrer la bonne réponse avec le bon nombre de chiffres (« 3,40 », pas « 3,4 ») —
  « Voir la réponse » d'une question numérique affiche la valeur brute du JSON :
  `ValeurAttendue` (`src/components/terminale/QuestionVerifiable.tsx`) fait `String(valeur)`
  et ignore `chiffresSignificatifs` ; un pH se donne en décimales, pas en chiffres
  significatifs (champ à ajouter au schéma, ou règle propre au pH). Relevé sur
  `l-acides-bases-042` et `-045`. DoD : valeur affichée conforme, test, `verify.mjs` OK.
  Fait le 2026-10-05 : champ `decimales` (pH) ajouté au schéma, à côté de
  `chiffresSignificatifs` (jamais les deux) ; `ecritureValeurAttendue` (testée) affiche
  « 3,40 », « 2,0 », « 1,2 × 10⁴ » ; charte § 3.6 et chapitre-témoin à jour. En passant, la
  saisie accepte aussi les puissances de dix (« 2,0×10^-3 », « 1×10^4 », « 10⁴ ») et, quand
  l'unité porte déjà « × 10ⁿ », la valeur entière aussi bien que le nombre devant 10ⁿ.
  PR : #106.

**Phase 4 — la production**

- [ ] (P2) Écrire la page « Méthodes » de chaque matière — chapitre transverse
  `methodes-maths` (logique, raisonnements, Python, rédaction, calculatrice) et
  `methodes-physique-chimie` (mesure et incertitudes, chiffres significatifs, analyse
  dimensionnelle, résolution de problème, Python) ; `/tle-chapitre <matiere> methodes-<matiere>`,
  sans type bac (charte § 2.1). Y montrer la boucle Python `for i in range(1, n + 1)` avec
  décalage d'indice, fréquente dans les annales et retirée du type bac de Limites de suites
  (tb-004) faute d'exemple dans le cours. DoD : § 9.4 de la charte.
- [x] Étudier comment produire un chapitre en consommant moins, sans perdre en qualité —
  mesures réelles des sessions Dénombrement, Acides-bases et Récurrence : ≈ 100 $ au tarif
  public par chapitre complet, dont ≈ 2 % pour le texte final, le reste en relectures de
  mémoire (session principale jusqu'à 530 k tokens, ≈ 20 lancements d'agents qui relisent
  tout) ; cinq pistes chiffrées, −35 à −45 % au total, qualité intacte (mêmes relectures,
  même réflexion pour qui écrit et relit). Étude : `chantiers/terminale/optimisation-tokens.md`.
  Session du 2026-10-05.
- [x] (P1) Alléger la session qui coordonne un chapitre, et mesurer ce que coûte chaque
  chapitre — `/tle-chapitre` : une session par partie, jamais de travail d'interface dans la
  même session ; ne lit que les §§ 12 et 9.4 de la charte ; rapports d'agents écrits dans un
  fichier (la session ne garde que verdict, compteurs et défauts) ; rendu contrôlé par un
  script (défilement horizontal, erreurs KaTeX et console), 4 captures regardées au lieu de
  20 ; un chapitre à la fois, session neuve après une coupure de plus d'une heure ; usage de
  la session (`get_session` → `usage`) et `total_tokens` de chaque agent dans le corps de PR.
  Pistes 1 et 4 de l'étude, gain estimé −18 à −25 %. DoD : commande modifiée, essayée sur le
  prochain chapitre, coût comparé à la référence (Acides-bases : 98,7 $ pour les deux parties).
  Fait le 2026-10-05 : `.claude/commands/tle-chapitre.md` réécrit (hygiène de session, lecture
  des seuls §§ 12 et 9.4, rapports dans `$TRAVAIL`, relevé `couts.tsv` + `get_session`,
  section `## Coût` dans la PR) ; `tle-relecteur` et `tle-eleve-testeur` écrivent leur rapport
  dans un fichier hors dépôt et ne rendent qu'un résumé ; `scripts/controle-rendu.mjs` (testé)
  remplace les 20 captures (charte §§ 12 et 9.4). Reste : l'essayer sur le prochain chapitre
  et comparer le coût. PR : #109.
- [x] (P2) Les formules longues font déborder la page sur téléphone en physique-chimie —
  `controle-rendu.mjs physique-chimie acides-bases` : défilement horizontal à 390 px sur les
  notions `reaction` (page de 536 px) et `couples-usuels` (635 px), causé par des équations
  chimiques et des « Conclusion : … » en formule en ligne dans les étapes d'exemple, qui ne
  se coupent pas. Trancher : couper les formules côté contenu (formule centrée `$$…$$`) ou
  permettre la coupure / un cadre défilant côté composant. DoD : `controle-rendu.mjs` sans
  écart sur les deux chapitres.
  Fait le 2026-12-07 (PR des corrections d'affichage, #142) : côté composant — une équation écrite dans un seul `\mathrm{…}` est sortie en morceaux (`couperMathrm`, `TextWithMath`) et passe à la ligne après + et → ; `controle-rendu.mjs physique-chimie acides-bases` sans écart.
- [x] (P3) Un lien dans un lien sur la liste des sujets type bac — avertissement React
  `validateDOMNesting` (`<a>` dans `<a>`) relevé par `controle-rendu.mjs maths denombrement` :
  `SourceDeLExercice` (`src/components/terminale/FicheExercice.tsx`) met le lien de la source
  dans la carte cliquable (revu sur Limites de fonctions le 2026-10-12). DoD : plus
  d'avertissement, `verify.mjs` OK.
  Fait le 2026-12-07 (PR des corrections d'affichage, #142) : `SourceDeLExercice` prend `lien={false}` dans la carte cliquable de la liste ; le lien vers le sujet reste sur la page de l'exercice ; test ajouté.
- [x] (P2) Les formules s'affichent en code brut ($…$) dans la note « D'après … » des sujets
  type bac — vu au rendu de Limites de suites, et sur Récurrence et Dénombrement. La note
  d'adaptation passe par `TextWithMath` (`SourceDeLExercice`,
  `src/components/terminale/FicheExercice.tsx`) ; test ajouté (`Entrainement.test.tsx`).
  PR : #118.
- [x] (P2) Une page de cours peut se figer si une question contient du code avec « ** » —
  relevé par la relecture de Limites de suites (bloc 068, corrigé côté contenu) : un `**` sans
  pendant dans un texte (puissance Python hors du champ `code`) fait boucler sans fin
  `tokenize` (`src/components/math/TextWithMath.tsx`, l. 40-62). DoD : `tokenize` traite un
  `**` isolé comme du texte ; `controles-mecaniques.mjs` signale un texte au nombre impair de
  `**` ; test ajouté ; `verify.mjs` OK.
  Fait le 2026-12-07 (PR des corrections d'affichage, #142) : `tokenize` affiche tel quel un `**` ou un `$` sans pendant (il bouclait sans fin) ; `controles-mecaniques.mjs` bloque un texte au nombre impair de `**` (règle `gras`) ; tests ajoutés.
- [x] (P1) Une fiche de lecture par chapitre, pour ne plus relire tout le programme à chaque
  étape — `scripts/contexte-chapitre.mjs <matiere> <slug> [--role …]` : lignes du programme
  du chapitre (+ celles qu'il peut citer) et ordre des chapitres, formulations d'annales
  filtrées (161 k → 5 k tokens), index des chapitres antérieurs (21 k → 1 k par chapitre),
  sections du référentiel utiles au rôle ; fiches des six agents `tle-*` mises à jour
  (sources complètes seulement en cas de doute). À faire avant que les chapitres antérieurs
  s'accumulent : sans elle, l'auteur du cours relit tous les cours précédents (≈ 290 k tokens
  au 15e chapitre). Piste 2, gain estimé −8 à −12 %. DoD : script testé, verify OK, un
  chapitre produit avec.
  Fait le 2026-10-05 : `scripts/contexte-chapitre.mjs <matiere> <slug> [--role …]` (6 rôles,
  5 tests) ; fiches mesurées : Dénombrement 5 k (auteurs) à 12 k tokens (relecteur, avec
  annales et format de l'épreuve) au lieu de ≈ 190 k (programme 22 k + annales 160 k +
  référentiel 9 k) ; physique-chimie 6 à 8 k au lieu de 52 k ; Loi binomiale
  (le plus tombé au bac) ≈ 29 k pour le relecteur ; élève-testeur ≤ 2 k. Les six agents
  `tle-*` lisent la fiche (`fiche:`), sources complètes seulement en cas de doute ;
  `/tle-chapitre` prépare les fiches. Reste : un chapitre produit avec. PR : #110.
- [x] (P2) Trouver automatiquement les défauts simples avant la relecture, et ne relire que
  ce qui a changé — script de contrôles mécaniques lancé par les auteurs avant de rendre
  (indice qui contient la valeur à saisir, nombre d'indices par marche, chaque formule compilée
  par KaTeX, renvois `revoir` / `de`, virgule `{,}`, unités en physique-chimie, somme des
  points type bac, tutoiement) ; tours 2 et 3 de `tle-relecteur` sur les seuls items modifiés
  (extraits par script) avec son rapport précédent ; corrections renvoyées à l'auteur dans les
  5 minutes, sinon à un correcteur neuf qui ne lit que les items en cause. Piste 3, gain
  estimé −8 à −12 %. DoD : script sans faux bloquant sur Dénombrement et Acides-bases, agents
  mis à jour.
  Fait le 2026-10-05 : `scripts/controles-mecaniques.mjs` (schémas, intégrité, couverture et
  les contrôles ci-dessus ; 3 399 + 2 358 formules compilées, aucun bloquant sur Dénombrement
  ni Acides-bases, chaque règle prise en défaut sur une copie du témoin) et
  `scripts/extraire-items.mjs` (par identifiant, ou `--instantane` / `--depuis`), testés ;
  auteurs (dont `tle-auteur-cours`, qui reçoit Bash pour ce seul usage), relecteur, charte
  § 12 et `/tle-chapitre` (§ 2 bis : instantané, correction dans les 5 minutes ou
  correcteur neuf, tours 2-3 ciblés) à jour. PR : #111.
- [ ] (P3) Vérifier que quelques indices d'Acides-bases ne donnent pas la réponse — 6 indices
  qui écrivent un nombre égal à la valeur à saisir (déjà dans l'énoncé ou petit entier :
  `x-acides-bases-008` q1, `-018` q2, `-019` q4, `-020` q2, `-027` q3) ; trancher s'ils donnent
  vraiment la réponse. DoD : `controles-mecaniques.mjs` relu, corrections passées par
  `tle-relecteur`.
- [x] (P3) Moins de réflexion pour la session qui coordonne, consignes communes allégées —
  session principale en `/effort high` ; agents `tle-*` en `xhigh` écrit dans leur fiche
  (champ `effort`, à vérifier sur un agent) ; § 13 (français) de `CLAUDE.md` déplacé dans un
  fichier lu seulement pour le français (−4,5 k tokens à chaque pas de chaque agent). Piste 5,
  gain estimé −3 à −5 %.
  Fait le 2026-10-05 : la documentation Claude Code (« Subagents », champ `effort` :
  `low`…`xhigh`, `max` ; il l'emporte sur `/effort` de la session) confirme le champ ;
  `effort: xhigh` écrit dans les six fiches `tle-*` — nécessaire, car la session cloud
  démarre en `high` et un agent sans ce champ hériterait de `high`. `/effort high`
  recommandé dans `/tle-chapitre` et `CLAUDE.md` § 14. § 13 (français) déplacé dans
  `docs/volet-francais.md` (renvois mis à jour : agents `french-*`, commandes français,
  `MAP.md`) : `CLAUDE.md` passe de 29,7 à 23,7 Ko (≈ −2 k tokens à chaque pas, moins que
  les 4,5 k estimés). Reste : vérifier sur le prochain chapitre, dans les relevés de coût,
  que les agents tournent bien en `xhigh`. PR : #112.
- [ ] (P2) Écrire les chapitres suivants, un par session — dans l'ordre de la classe, deux
  items par chapitre (« le cours », « les exercices »), ajoutés ici par les sessions pilotes ;
  plusieurs sessions en parallèle possibles, un chapitre chacune.
  - [x] Récurrence et suites : le cours — 3 notions (priorités mesurées : le raisonnement par
    récurrence et l'encadrement / sens de variation incontournables, modéliser une évolution
    fréquent), 40 blocs, 5 cartes de mémo ; relecteur PASS au 2e tour puis au 3e après le test
    « élève » (2 bloquants corrigés) ; couverture « cours » sans écart. Le chapitre reste seul
    (décision de Thibaud du 2026-10-01). PR : #104.
  - [x] Récurrence et suites : les exercices — 24 exercices (11 Comprendre, 10 S'entraîner,
    3 Approfondir), 12 questions éclair, 4 exercices type bac (20 points, tous adaptés
    d'annales citées, limités à ce chapitre, à la première et aux Méthodes) ; tous les
    planchers atteints ; relecteur PASS au 1er tour puis au 2e après le test « élève »
    (verdict CLAIR, aucun bloquant) ; couverture « exercices » sans écart. Livré dans la même
    PR que le cours (décision de Thibaud du 2026-10-01). PR : #104.
  - [x] Remettre dans le type bac de Récurrence et suites les questions retirées des sujets
    adaptés, maintenant que « Limites de suites » est écrit (cours PR #114, exercices PR #118) —
    limites, convergence et seuils (voir les notes `adaptation` de
    `content/terminale/maths/chapitres/recurrence-suites/type-bac.json` et des exercices
    x-012, x-017, x-020).
    Fermé le 2026-12-07 sans être fait : impossible tel quel, ces questions demandent un chapitre qui vient plus tard dans l'année (règle d'or 5 de la charte, bloqué aussi par le contrôle de couverture). Remplacé par l'item « Proposer les sujets de bac complets… » ci-dessous.
  - [ ] Montrer en image comment une suite uₙ₊₁ = f(uₙ) monte sans sortir de son intervalle —
    souhait de l'élève-testeur pour la notion « encadrement et sens de variation » : les
    termes de l'exemple `l-recurrence-suites-022` placés sur le segment [0 ; 1] (figure SVG
    sous `public/figures/terminale/maths/recurrence-suites/`), ou un widget « escalier » quand
    les figures animées existeront.
  - [x] Limites de suites : le cours — 6 notions (priorités mesurées sur 103 sujets : suite
    monotone et bornée incontournable, 92 % ; définitions, opérations, comparaison, suites
    géométriques et seuils fréquents), 72 blocs, 11 cartes de mémo, une figure (bande de
    convergence) ; relecteur PASS au 2e tour, élève-testeur (1 bloquant corrigé), 3e relecture
    sur les blocs modifiés : un seul défaut d'une ligne (068), corrigé et contrôlé au rendu ;
    couverture « cours » sans écart. PR : #114.
  - [x] Limites de suites : les exercices — 34 exercices (15 Comprendre, 15 S'entraîner,
    4 Approfondir), 19 questions éclair, 4 exercices type bac (23 points, tous adaptés
    d'annales citées, sans ℓ = f(ℓ), ln, exponentielle ni croissances comparées) ; tous les
    planchers atteints ; relecteur PASS dès le 1er tour, puis aux 2e et 3e tours ciblés sur
    les retouches ; élève-testeur CLAIR (15/15 en Comprendre, aucun bloquant, 6 gênes levées
    dans les indices et solutions) ; couverture « exercices » sans écart. Coût : 37 $. PR : #118.
  - [x] Compléter le cours de Limites de suites sur cinq points où l'élève a hésité — demandé
    par Thibaud le 2026-10-10 : majorant et minorant nommés (`l-002`) ; √n et raccourci
    « quotient des coefficients » comme contrôle dans la méthode `l-021` ; réciproque fausse du
    théorème de convergence monotone (`l-051`) ; geste « Soit A un réel… » (`l-054`) ; exemple
    « non majorée » (`l-073`, ajouté) et propriété « tend vers +∞ ⇒ non majorée » (`l-074`,
    ajoutée). Exercices réalignés (x-020, x-021, x-033). Relecteur PASS (3 tours ciblés).
    PR : #118.
  - [x] Polir cinq formulations du cours de Limites de suites — non bloquants du relecteur,
    laissés ouverts : `l-051` (réciproque : écrire la suite (−1)ⁿ/n avec parenthèses et dire
    pourquoi elle tend vers 0) ; `l-021` (l'étape 6 porte deux idées, méthode de 184 mots) ;
    `l-074` (suit directement la démonstration 007 : deux blocs formels d'affilée, 117 mots) ;
    `l-002` (une phrase de 28 mots, au-delà des 25 de la charte) ; `l-014` (le « retenir » de
    la section 1 ne cite pas la propriété 074). Rapport : relecture « gênes », tour 3.
    Fait le 2026-12-07 (PR des petites retouches, #141) : les cinq formulations polies, nouveau piège 075 ; relu PASS.
  - [ ] Une animation pour voir une suite entrer dans une bande autour de sa limite — souhait de
    l'auteur du cours (notion « définitions », bloc `l-limites-suites-010`) : un curseur pour
    la largeur de la bande, qui affiche le rang à partir duquel tous les termes y restent.
    Quand les figures animées existeront.
  - [x] Limites de fonctions : le cours — 5 notions (priorités mesurées sur 103 sujets :
    fonctions de référence et croissances comparées incontournables, 55 % et 81 % ;
    définitions et asymptotes, opérations, comparaison fréquents), 60 blocs dont 2
    démonstrations exigibles (limites de exp, croissance comparée de xⁿ et exp), 9 cartes de
    mémo, 2 figures (fonction inverse et ses asymptotes, deux asymptotes sur une même courbe) ;
    sans logarithme ni continuité nommée. Relecteur PASS au 1er tour, élève-testeur
    À clarifier (1 bloquant : étape sautée dans la démonstration 051 ; forme 0/0 en un réel
    ajoutée) puis tout corrigé, relu en 2 tours ciblés (PASS au 3e) ; couverture « cours »
    sans écart. Coût : 26 $. PR : #121.
  - [x] Limites de fonctions : les exercices — 29 exercices (13 Comprendre, 13 S'entraîner,
    3 Approfondir), 17 questions éclair, 4 sujets type bac (21 points, chacun adapté d'un
    vrai sujet, cité) ; forme 0/0 en un réel travaillée
    (x-011, x-022, une question éclair). Relecteur PASS au 1er tour ; élève-testeur
    À clarifier (1 bloquant : côté de l'asymptote dans x-014) ; corrigé, avec une étape
    « position de la courbe par rapport à l'asymptote » ajoutée à la méthode du cours
    `l-limites-fonctions-008`, relu au 2e tour (PASS) ; couverture sans écart. Coût : 29 $.
  - [x] Polir les exercices de Limites de fonctions — non bloquants du relecteur au 2e tour :
    dernier indice de x-002 q3 et x-005 q3 trop proche de la réponse ; tb-004 ne cite pas
    `bo-m-limites-fonctions-04` ; tb-002 q3a et tb-004 n'ont qu'un indice pour plusieurs
    étapes ; étape 3 de la méthode `l-limites-fonctions-008` dense (83 mots). Gênes de
    l'élève-testeur : le cours n'a pas d'exemple de trinôme factorisé par (x − a) ni de
    quotient de degrés différents en l'infini (les indices le montrent) ; dans la marche
    Comprendre, les croissances comparées (x-004 à x-006) passent avant les opérations
    dont elles se servent. Rapports : relecture tour 2 et élève-testeur, session du 2026-10-12.
    Fait le 2026-12-07 (PR des petites retouches, #141) : exercices polis, renvois de x-011 q2 et x-022 q2/q3 vers le nouvel exemple 061 ; relu PASS. Restent : l'ordre de la marche Comprendre (sans effet à l'écran : décision d'interface) ; plafond type bac « opérations » 3/2 accepté.
  - [x] Vérifier l'année d'un sujet de septembre dans l'index des annales — l'entrée
    `an-2026-metropole-septembre-j2` de `content/terminale/maths/annales.json` (citée par
    tb-limites-fonctions-002) pointe vers un PDF de l'APMEP daté du 9 septembre 2025 : la
    source affichée sous l'exercice porterait la mauvaise année. À confier à `annales-indexeur`.
    Fait le 2026-12-07 (PR des petites retouches, #141) : année et adresse du sujet de septembre 2026 corrigées dans annales.json.
  - [x] Polir trois formulations du cours de Limites de fonctions — non bloquants du
    relecteur au 3e tour, laissés ouverts : `l-limites-fonctions-029` (étape 6, phrase de
    36 mots, à couper après le nom de la figure) ; `l-limites-fonctions-052` (étape 4,
    « exposant ax » reprend la lettre a déjà prise par le réel de l'étape 2 : écrire kx) ;
    `l-limites-fonctions-003` (f définie sur [m ; +∞[ puis x qui tend vers −∞).
    Fait le 2026-12-07 (PR des petites retouches, #141) : trois formulations polies, nouvel exemple 061 ; relu PASS.
  - [x] Repérer automatiquement une figure qui ne s'affiche pas — une figure du cours de
    Limites de fonctions était cassée (une espace manquante dans le fichier) et aucun contrôle
    ne l'a vue : seuls l'élève-testeur et le relecteur l'ont trouvée. Ajouter à
    `controles-mecaniques.mjs` la lecture de chaque SVG cité par un bloc `figure` (XML bien
    formé), et à `controle-rendu.mjs` un contrôle des images non chargées (`naturalWidth`
    nul). **Deuxième cas** le 2026-10-15 (Vecteurs de l'espace, `cube-plans-bde-cfh.svg`,
    même espace manquante) : à faire en priorité, la troisième fois serait de trop.
    Fait le 2026-12-07 (PR des corrections d'affichage, #142) : `couverture-terminale.mjs` (donc `controles-mecaniques.mjs`) refuse un SVG mal formé (`figure-illisible`, analyse XML par jsdom) ; `controle-rendu.mjs` signale une image chargée sans contenu ; les deux essayés sur une figure cassée exprès ; test ajouté.
  - [x] Écrire le mot-clé des cartes du mémo en clair — l'interface affiche « Mot-clé :
    fonctions-reference » (identifiant brut, avec tirets et sans accent) sous chaque carte
    (`CarteMemo`), vu sur Limites de fonctions en sombre à 1280 px.
    Fait le 2026-12-07 (PR des corrections d'affichage, #142) : les 128 mots-clés réécrits en clair (« probabilités totales »), charte § 3.9 mise à jour, `controles-mecaniques.mjs` bloque un mot-clé écrit comme un identifiant (règle `mot-cle`).
  - [x] Ne plus rejeter un point en début de ligne après une formule — sur téléphone, une
    phrase qui finit par une formule voit son point passer seul à la ligne suivante (« vers
    +∞ » puis « . Mais… », idée de la notion « croissances comparées » de Limites de
    fonctions, 390 px) : lier la ponctuation à la formule qui la précède (rendu KaTeX en ligne,
    `lib/typographie`). Même famille : un intervalle coupé après son crochet (« ]− » en fin de
    ligne, « ∞ ; 0[ » sur la suivante), vu dans le rappel `l-primitives-equations-differentielles-002`
    à 1280 px.
    Fait le 2026-12-07 (PR des corrections d'affichage, #142) : la ponctuation qui suit une formule (. , ) …) passe dans la formule (`\text{…}`, même boîte que le dernier symbole) ; une formule courte (≤ 20 caractères, ex. un intervalle) est mise entre accolades et ne se coupe plus ; tests ajoutés.
  - [x] Continuité et théorème des valeurs intermédiaires : le cours — 4 notions (priorités
    mesurées sur 103 sujets : théorème des valeurs intermédiaires et limite d'une suite
    uₙ₊₁ = f(uₙ) incontournables, 73 % et 53 % ; fonction continue fréquent, relevée d'un cran
    car les deux autres en dépendent ; dichotomie, Newton et sécante plus rare, 3 %), 60 blocs
    dont 10 exemples, 10 « vérifie », 3 programmes Python, 6 cartes de mémo, 4 figures ; le
    théorème sur un intervalle ouvert présenté comme extension admise ; sans logarithme, ni
    dérivée d'une composée, ni convexité. Relecteur NEEDS_REVISION au 1er tour (1 bloquant),
    élève-testeur À clarifier (1 bloquant : la méthode de la sécante sautait une étape) ;
    tout corrigé avec les 13 gênes, relu au 2e tour ciblé (PASS) ; couverture « cours » sans
    écart. Coût : 27 $. PR : #123.
  - [x] Continuité et théorème des valeurs intermédiaires : les exercices — 24 exercices
    (10 Comprendre, 11 S'entraîner, 3 Approfondir), 13 questions éclair, 5 sujets type bac
    (27 points, chacun adapté d'un vrai sujet, cité ; logarithme transposé à l'exponentielle).
    Relecteur PASS au 1er tour ; élève-testeur À clarifier (1 bloquant : « non continue ⇒ non
    dérivable » demandé sans que le cours dise ce qu'est une contraposée) ; cours complété
    (méthode `l-continuite-061` « réciproque et contraposée », racine √(ax + b) continue,
    arrondi par le milieu pour une fonction décroissante), gênes et non bloquants corrigés,
    relu en 2 tours ciblés (PASS au 3e) ; couverture sans écart. Même PR que le cours, à la
    demande de Thibaud. Coût : 48 $ (session entière : 75 $). PR : #123.
  - [x] Polir six détails du cours de Continuité — non bloquants du relecteur :
    figure de Newton (`l-continuite-037`), la tangente en x₁ est cachée sous la courbe alors
    que le titre en annonce deux ; `l-continuite-026`, phrase de 31 mots (25 au plus) ;
    `l-continuite-053`, deux étapes de suite commencent par « Or » ; `l-continuite-025`
    (facultatif), écrire les images qui justifient 0,682 < α < 0,683 ; `l-continuite-007`,
    143 mots (120 au plus) : retirer « En 0, … ne se pose pas » (déjà en 008) et « Au bac,
    la justification habituelle… » (déjà dans le « retenir » 013) ; `l-continuite-061`
    (méthode réciproque et contraposée) s'intercale entre la propriété 007 et son exemple
    008 : la déplacer entre 010 et 011, et mettre sa dernière étape à l'impératif.
    Fait le 2026-12-07 (PR des petites retouches, #141) : six détails du cours polis, figure de la méthode de Newton ; relu PASS.
  - [x] Polir les exercices de Continuité — non bloquants laissés ouverts : dans tb-003 q6 et
    tb-002 q8b, « rang », « a » et « n » restent en texte simple (« dépasse a » se lit
    d'abord comme le verbe avoir) ; dans la marche Comprendre, les exercices de la notion
    « fonction continue » (x-007, x-008) viennent après ceux des notions ★★★ (ordre gardé :
    la charte met la priorité d'abord). Rapports : relecture tour 3 et élève-testeur,
    session du 2026-10-13.
    Fait le 2026-12-07 (PR des petites retouches, #141) : exercices et type bac polis ; relu PASS.
  - [ ] Une animation « escalier » pour voir une suite uₙ₊₁ = f(uₙ) aller vers le point où la
    courbe coupe la droite y = x — souhait de l'auteur du cours de Continuité (notion
    « limite d'une suite », figure fixe `suite-escalier.svg` en attendant) ; à faire quand les
    figures animées existeront (rejoint l'item de Récurrence et suites ci-dessus).
  - [x] Dérivation et convexité : le cours — fait le 2026-10-14 (PR #125) : 6 notions (4 ★★★ mesurées
    sur les annales : étude complète 77 %, convexité 68 %, point d'inflexion 63 %, dérivée
    seconde 60 % ; composée ★★ à 49 % gardée malgré trois notions qui en dépendent),
    74 blocs, 9 cartes de mémo, 5 figures. Relecture PASS au tour 2, test élève : bloquant
    (unicité du point d'inflexion) corrigé et relu. Découpage : 6 notions au lieu des 4
    proposées dans `chantiers/terminale/chapitres-maths.md` § 5 (étude complète et
    tangentes/inégalités à part, lecture graphique avec le point d'inflexion).
  - [x] Dérivation et convexité, petites retouches du cours — non bloquants de la relecture
    n° 2 (rapport de session du 2026-10-14) : le mot « réciproque » ambigu dans la propriété
    du point d'inflexion (l-…-061), l'hypothèse « tableau de signes » non nommée à l'étape 4
    de la démonstration l-…-073, la carte `point-inflexion` et le retenir l-…-072 qui
    énoncent l'équivalence sans ses hypothèses, trois phrases de plus de 25 mots (essentiel
    n° 2 de `meta.json`, définition l-…-033, carte `point-inflexion`). Gênes de l'élève
    testeur sur les exercices, côté cours : dire « en dessous **ou sur** » (sens large) dans
    la définition de la convexité l-…-033 ; un exemple qui associe f, f' et f'' à leurs
    courbes (attendu du bac, seulement en marche 3 aujourd'hui) ; un exemple de tangente au
    bord de l'intervalle (x-030 q4).
    Fait le 2026-12-07 (PR des petites retouches, #141) : « réciproque » remplacé par l'hypothèse du tableau de signes (061, 073, 072, carte du mémo), définition 033 au sens large, nouvel exemple « associer f, f', f'' à leurs courbes » (075 figure, 076, vérifie 077), tangente au bord (045, 060) ; relu PASS. Non bloquants : 077 s'appuie sur « g décroît ⇒ g' ≤ 0 » (acquis de première à nommer) ; la vue simplifiée de la carte point-inflexion omet l'hypothèse ; 076 à 123 mots.
  - [ ] Une animation « tangente qui glisse » le long d'une courbe : elle reste d'un côté
    tant que la courbe est convexe ou concave, et la traverse au point d'inflexion — souhait
    de l'auteur du cours de Dérivation et convexité ; à faire quand les figures animées
    existeront.
  - [x] Dérivation et convexité : les exercices — fait le 2026-10-14 (PR #125), même session que le
    cours : 37 exercices (16 Comprendre, 16 S'entraîner, 5 Approfondir), 18 questions
    éclair, 5 sujets type bac adaptés d'annales (29 points, dont les deux premières figures
    de type bac du site). Relecture PASS au tour 2 ; test élève CLAIR (16/16 en Comprendre).
  - [x] Dérivation et convexité, petites retouches des exercices — non bloquants de la
    relecture n° 2 (rapport de session du 2026-10-14) : « question b » → « question B.5.b »
    dans tb-001 B.5.c ; « f deux fois dérivable » à préciser dans la question éclair
    inflexion-borne ; x-033 q4, l'indice 2 parle d'un tableau de signes alors que la q3 est
    un QCM. Et un exercice de marche S'entraîner où l'on lit la convexité sur la courbe de f'
    (demandé par tb-001 A.2, aucun exercice ne l'entraîne) — il faut une figure.
    Fait le 2026-12-07 (PR des petites retouches, #141) : tb-001 B.5.c, question éclair inflexion-borne, x-033 q4, nouvel exercice x-038 « lire la convexité sur la courbe de f' » avec figure ; relu PASS. Non bloquant : indices de x-038 q3 et q4 très proches de la réponse.
  - [x] Vecteurs, droites et plans de l'espace : le cours — fait le 2026-10-15 : 6 notions
    (priorités mesurées sur 103 sujets, aucune ★★★ : droites et vecteurs colinéaires 49 %,
    positions relatives 48 %, bases et repères 33 %, démontrer un alignement / parallélisme /
    coplanarité 31 % → ★★ ; vecteurs et combinaisons 14 %, plans 11 % → ★), 77 blocs,
    6 cartes de mémo, 11 figures en perspective (les premières du site). Frontière posée avec
    le chapitre des représentations paramétriques : aucun système à deux inconnues. Relecteur
    PASS au tour 1, élève-testeur À clarifier (3 bloquants : direction d'un plan, droites non
    coplanaires, prouver « non coplanaires ») ; corrigé et relu au tour 2 (PASS).
  - [x] Vecteurs, droites et plans de l'espace : les exercices — même session, à la demande
    de Thibaud : 32 exercices (15 Comprendre, 13 S'entraîner, 4 Approfondir), 17 questions
    éclair, 5 sujets type bac adaptés d'annales (27 points ; questions de produit scalaire,
    représentations paramétriques et équations de plan retirées et notées dans `adaptation`,
    à remettre quand ces chapitres seront écrits), 15 figures de plus. Élève-testeur CLAIR
    (15/15 en Comprendre) ; relecteur NEEDS_REVISION aux tours 1 et 2 (un message d'erreur
    faux, une figure au fichier cassé, deux indices qui donnaient la réponse), PASS au
    tour 3. Coût : 86 $ pour les deux parties, avec deux coupures (limite des 5 h, puis
    limite de la semaine) et une première rédaction des exercices perdue.
  - [x] Vecteurs de l'espace, petites retouches — non bloquants laissés ouverts par le
    relecteur (rapport du tour 3, session du 2026-10-15) : étiquette P serrée contre D dans
    la figure des plans BDE et CFH (x-029) ; formulation du complément barycentre
    (`l-vecteurs-espace-013`) ; étape 5 de la méthode `l-vecteurs-espace-066` longue ;
    x-008 q2 pourrait se passer de la base (piste du relecteur, à relire si appliquée).
    Fait le 2026-12-07 (PR des petites retouches, #141) : complément barycentre 013, étape 5 de 066 raccourcie, étiquette P de la figure de x-029, x-008 q2 sans la base ; relu PASS.
  - [x] Vecteurs de l'espace : remettre dans le type bac les questions retirées des sujets
    adaptés, quand « Orthogonalité et distances » et « Représentations paramétriques et
    équations cartésiennes » seront écrits (notes `adaptation` de
    `content/terminale/maths/chapitres/vecteurs-espace/type-bac.json`).
    Fermé le 2026-12-07 sans être fait : impossible tel quel, ces questions demandent un chapitre qui vient plus tard dans l'année (règle d'or 5 de la charte, bloqué aussi par le contrôle de couverture). Remplacé par l'item « Proposer les sujets de bac complets… » ci-dessous.
  - [ ] Une animation pour faire tourner un cube et voir deux droites non coplanaires —
    souhait de l'auteur du cours de Vecteurs de l'espace (la perspective trompe : deux droites
    semblent se couper sur le dessin) ; à faire quand les figures animées existeront.
  - [x] Fonction logarithme népérien : le cours — fait le 2026-10-16 (PR #128) : 6 notions (priorités
    mesurées sur 103 sujets : dérivée de ln et de ln(u) 71 %, équations, inéquations et
    seuils 66 %, limites et croissances comparées 53 % → ★★★ ; propriétés algébriques 23 % et
    définition 17 % relevée d'un cran (tout le chapitre en dépend) → ★★ ; problèmes et
    algorithme de Briggs 12 % → ★), 84 blocs, 9 cartes de mémo, 4 figures. Relecteur PASS au
    tour 1, élève-testeur CLAIR (18/18 « vérifie ») ; non bloquants et gênes corrigés, relus
    aux tours 2 et 3 (PASS).
  - [x] Fonction logarithme népérien : les exercices — même session, à la demande de
    Thibaud : 34 exercices (14 Comprendre, 17 S'entraîner, 3 Approfondir), 17 questions
    éclair, 5 sujets type bac adaptés d'annales (26 points, aucune question retirée).
    Relecteur PASS au tour 1, élève-testeur CLAIR (14/14 en Comprendre) ; retouches relues au
    tour 2 (PASS). Coût : environ 73 $ pour les deux parties, avec deux coupures de limite
    d'usage (agents repris sans rien perdre, grâce aux commits après chaque agent).
  - [x] Logarithme népérien, petites retouches — non bloquants laissés ouverts (rapports de
    relecture et d'élève-testeur du 2026-10-16) : nommer l'outil « produit scalaire nul,
    critère de première » dans l'exemple `l-logarithme-083` ; le premier indice de x-007 q2
    redonne la réponse de q1 ; « ln » en italique et graduation « 5 » traversée par un
    pointillé dans les figures du cours et `x-triangle-tangente.svg` ; deux `attendusBac` de
    `notions.json` citent f et h sans les définir ; « intervalle » au lieu de « réunion
    d'intervalles » à l'étape 5 de la méthode `l-logarithme-007` ; le passage à l'inverse
    (x-012 q1) n'est pas montré dans le cours ; pas de « vérifie » après la concavité
    (`l-logarithme-051`, plafond de la notion atteint).
    Fait le 2026-12-07 (PR des petites retouches, #141) : cours 083, 007, 066 (passage à l'inverse), attendusBac de f et h avec leur définition (annales alignées), x-007 q2, renvois x-002/x-012/x-015, figures (ln droit, pointillé, tangentes, étiquette P) ; relu PASS au 3e tour. Non bloquants : 066 à 128 mots et ne redit plus « limite de ln en b = ln b » (posé en 059/068) ; chiffres en italique dans deux figures ; l'attendusBac de Nouvelle-Calédonie 2025 J2 cite f sans la définir (PDF APMEP introuvable).
  - [x] Les QCM des cours de Continuité, Dérivation et convexité ont toujours la bonne
    réponse en premier — le composant ne mélange pas les choix ; relevé par le relecteur du
    logarithme (dont les auteurs ont réparti les positions à la main). Mélanger les choix à
    l'affichage, avec une graine stable par question (session d'interface), ou réordonner
    les choix de ces deux chapitres.
    Fait le 2026-12-07 (PR des corrections d'affichage, #142) : mélange à l'affichage avec une graine stable par question, pour tous les QCM de terminale (voir l'item « La bonne réponse des QCM… »).
  - [x] Orthogonalité et distances dans l'espace : le cours — fait le 2026-10-16 (PR #129) : 5 notions
    (priorités mesurées sur 103 sujets : repère orthonormé 95 %, vecteur normal 91 %,
    projeté et distance 69 %, longueurs, aires et volumes 53 % → ★★★ ; produit scalaire 10 %
    relevé d'un cran, tout le chapitre en dépend → ★★), 80 blocs dont la démonstration
    exigible « le projeté est le point le plus proche », 10 cartes de mémo, 6 figures.
    Frontière posée avec le chapitre 9 : ni équation de plan, ni représentation
    paramétrique, ni système ; les projetés sont donnés puis vérifiés. Relecteur PASS au
    tour 1, élève-testeur À clarifier (1 bloquant : la méthode du projeté sautait une
    étape) ; corrigé, relu au tour 2 (PASS).
  - [x] Orthogonalité et distances dans l'espace : les exercices — même session, à la
    demande de Thibaud : 36 exercices (17 Comprendre, 15 S'entraîner, 4 Approfondir),
    19 questions éclair, 4 sujets type bac adaptés d'annales (24 points ; questions
    d'équation de plan et de représentation paramétrique retirées et notées dans
    `adaptation`). Élève-testeur 17/17 en Comprendre (1 bloquant : une étape de calcul
    sautée) ; relecteur NEEDS_REVISION au tour 1 (un sujet passait par un système du
    chapitre suivant, trois indices donnaient la réponse), PASS au tour 2. Coût : 71 $ pour
    les deux parties, avec une coupure de limite d'usage (agent repris sans rien perdre).
    PR : #129. Leçons : relecture ciblée des retouches du cours lancée en même temps que la
    relecture complète des exercices (un tour de gagné) ; l'architecte n'a pas de terminal :
    c'est l'orchestrateur qui lance la validation et recopie les chiffres de
    `frequences-annales.mjs` une fois le découpage écrit.
  - [x] Orthogonalité, petites retouches du cours — non bloquants laissés ouverts (rapports
    du 2026-10-16) : la règle ‖k·u⃗‖ = |k|·‖u⃗‖, la polarisation en 1/4, le produit
    « 3 termes × 3 termes » et la « droite incluse dans un plan » n'ont pas d'exemple dans
    le cours (les indices des exercices x-002, x-006, x-018, x-024 q5 et tb-001, tb-002
    comblent le manque) ; dire que u⃗·n⃗ = 0 met u⃗ dans la direction du plan ; la légende
    des figures 079 et 080 parle du « cube des exemples de cette page » alors que 041 et
    055 utilisent d'autres points A, B, C ; l'arête cachée [AD] touche l'étiquette D
    (`cube-diagonale-ec.svg`) ; marques d'angle droit en O serrées (`tetraedre-oabc.svg`) ;
    le titre de la notion « Longueurs, angles, aires et volumes » annonce des angles traités
    en notion 2 ; quelques phrases de plus de 25 mots (058, 071, 020).
    Fait le 2026-12-07 (PR des petites retouches, #141) : exemples ajoutés dans des exemples existants (‖k·u⃗‖, polarisation en 1/4, produit 3 × 3, droite contenue dans un plan), conséquence u⃗·n⃗ = 0 (043), légendes 079/080, titre « Aires et volumes », figures cube-diagonale-ec et tetraedre-oabc, phrases coupées ; relu PASS. Non bloquants : 071 reste à 131 mots ; la légende 079 parle d'un point C absent de 044.
  - [x] Orthogonalité, petites retouches des exercices — non bloquants du relecteur au
    tour 2 : le 2e indice de x-016 q3 tranche presque le vrai-faux (faire calculer 𝓑 × h
    avec les deux bases) ; le 2e indice de x-011 q1 et q2 désigne le bon choix.
    Fait le 2026-12-07 (PR des petites retouches, #141) : indices de x-016 q3 et x-011 q1/q2 rendus neutres ; relu PASS.
  - [x] Orthogonalité : remettre dans le type bac les questions retirées des sujets adaptés
    (équation cartésienne, représentation paramétrique, intersection), quand « Représentations
    paramétriques et équations cartésiennes » sera écrit (notes `adaptation` de
    `content/terminale/maths/chapitres/orthogonalite-espace/type-bac.json`).
    Fermé le 2026-12-07 sans être fait : impossible tel quel, ces questions demandent un chapitre qui vient plus tard dans l'année (règle d'or 5 de la charte, bloqué aussi par le contrôle de couverture). Remplacé par l'item « Proposer les sujets de bac complets… » ci-dessous.
  - [ ] Une animation pour faire tourner un cube avec un plan et sa diagonale orthogonale, ou
    un point et son projeté — souhait de l'auteur du cours d'Orthogonalité ; à faire quand
    les figures animées existeront (rejoint l'item du cube de Vecteurs de l'espace).
  - [x] Représentations paramétriques et équations cartésiennes : le cours — fait le
    2026-10-23 (PR #131) : 4 notions, toutes ★★★ mesurées sur 103 sujets (représentation
    paramétrique 98 %, équation de plan 91 %, intersections 71 %, coordonnées d'un projeté
    57 % ; ce projeté, oublié par le découpage proposé, devient une notion à part), 68 blocs
    dont la démonstration exigible (équation du plan normal à n⃗ passant par A), 13 exemples,
    14 « vérifie », 8 cartes de mémo, 2 figures neuves et 3 reprises. Le cours calcule enfin
    les projetés seulement donnés dans Orthogonalité (`-074`, `-055`) et résout un système à
    trois inconnues par substitution. Relecteur PASS aux tours 1, 2 et 3 (ciblés), élève-testeur
    CLAIR (14/14 « vérifie »).
  - [x] Représentations paramétriques et équations cartésiennes : les exercices — même
    session, à la demande de Thibaud : 32 exercices (15 Comprendre, 14 S'entraîner,
    3 Approfondir), 17 questions éclair, 4 sujets type bac adaptés d'annales (23 points,
    aucune question retirée). Relecteur NEEDS_REVISION au tour 1 (une case de réponse
    ambiguë, un critère « droite parallèle à un plan » absent du cours), PASS au tour 2 ;
    élève-testeur 15/15 en Comprendre (mêmes 2 bloquants). Coût : 67 $ pour les deux
    parties, avec deux coupures (limite des 5 h, puis limite de la semaine) ; agents repris
    sans rien perdre.
  - [x] Équations de l'espace, petites retouches — non bloquants laissés ouverts (rapport de
    relecture du tour 3, 2026-10-23) : la propriété `l-equations-espace-050` est passée à
    192 mots avec le critère de parallélisme (120 au plus) : sortir le critère dans un bloc
    à lui ; y écrire « repère orthonormé » comme 034 et 039 ; la solution de x-013 q2 saute
    « soit t = 2 » ; pas de renvoi en tb-002 q4 (conversion d'unités) ; « tangente » non
    défini en x-032 q4 (marche 3). Gênes de l'élève-testeur : pas de carte de mémo « base et
    coordonnées » (plafond de 2 cartes atteint).
    Fait le 2026-12-07 (PR des petites retouches, #141) : critère de parallélisme sorti dans un bloc à lui (069), « repère orthonormé », x-013 q2, « tangente » défini en x-032 q4, indice de conversion en tb-002 q4 ; relu PASS après correction de x-032 q4.
  - [ ] Une animation pour voir une droite percer un plan selon la valeur du paramètre t —
    souhait de l'auteur du cours d'Équations de l'espace ; à faire quand les figures animées
    existeront.
  - [x] Remettre dans les types bac de Vecteurs de l'espace et d'Orthogonalité les questions
    retirées des sujets adaptés — maintenant possible : équations de plan, représentations
    paramétriques et systèmes sont écrits (items de ces deux chapitres ci-dessus).
    Fermé le 2026-12-07 sans être fait : impossible tel quel, ces questions demandent un chapitre qui vient plus tard dans l'année (règle d'or 5 de la charte, bloqué aussi par le contrôle de couverture). Remplacé par l'item « Proposer les sujets de bac complets… » ci-dessous.
  - [x] Épreuves indépendantes, loi binomiale : le cours — fait le 2026-10-23 (PR #132) :
    5 notions au lieu des 3 proposées (le schéma de Bernoulli et la loi binomiale séparés ;
    « au plus, au moins » à la calculatrice séparé des seuils), priorités mesurées sur 103
    sujets (épreuves indépendantes 91 %, loi binomiale 85 %, calculatrice 81 %, schéma 68 %
    → ★★★ ; seuils 38 % → ★★). 70 blocs dont la démonstration exigible (probabilité de
    k succès), 13 exemples, 14 « vérifie », 9 cartes de mémo, 2 figures neuves (planche de
    Galton, diagramme de B(20 ; 0,25)), 3 programmes Python (échantillon, Galton,
    surréservation). Espérance et variance laissées au ch. 15. Relecteur PASS au tour 1 ;
    élève-testeur : 1 bloquant (où trouver la loi binomiale sur la calculatrice), corrigé
    (chemins TI, Casio, NumWorks et saisies écrites), relu PASS au tour 2 ciblé.
  - [x] Épreuves indépendantes, loi binomiale : les exercices — même session : 35 exercices
    (16 Comprendre, 15 S'entraîner, 4 Approfondir), 18 questions éclair, 4 sujets type bac
    (21 points, 3 adaptés d'annales, un sans calculatrice). Relecteur NEEDS_REVISION au
    tour 1 (une justification fausse en éclair, un indice qui donnait la réponse), PASS au
    tour 2 ; élève-testeur 15/16 en Comprendre (x-012 bloqué par la calculatrice, corrigé).
    Coût : 53,7 $ pour les deux parties, avec deux coupures (limite des 5 h) ; agents repris
    sans rien perdre. PR : #132, fusionnée par la session à la demande de Thibaud (la fusion
    automatique ne s'était pas faite une heure après l'ajout de « Vérification »). Leçons :
    le tour de correction unique à trois correcteurs, puis une seule relecture ciblée
    (40 items), a suffi ; le bloquant de l'élève-testeur n'était pas mathématique mais le
    mode d'emploi de la calculatrice — dans un chapitre où elle sert, demander à l'auteur du
    cours, dès le départ, le chemin d'accès par modèle et la saisie écrite dans les exemples.
  - [x] Loi binomiale, petites retouches — non bloquants laissés ouverts (rapport de
    relecture du tour 2, 2026-10-23) : x-028 et x-035 q3 gardent `from math import comb`
    alors que le cours (`l-loi-binomiale-056`) donne un programme qui marche sur
    calculatrice (aligner, ou dire « programme pour ordinateur ») ; la question éclair
    « sans remise » parle d'une boule noire non définie ; `-026` admet « probabilité =
    longueur de l'intervalle » en général, seul [0 ; p[ sert ; quatre blocs dépassent
    120 mots (`-003`, `-026`, `-056`, une étape de `-050`) ; tb-001 réutilise 0,98 pour deux
    probabilités (piège signalé, laissé) ; pas de « vérifie » après l'exemple d'optimisation
    `-067` (plafond de la notion atteint). Écart de quota accepté : 3 exercices Approfondir
    sur la notion « loi binomiale » (plafond indicatif 2).
    Fait le 2026-12-07 (PR des petites retouches, #141) : x-028 et x-035 q3 avec la fonction coef_binomial du cours (marche sur calculatrice), question éclair « sans remise », -026 limité à [0 ; p[, quatre blocs sous 120 mots ; relu PASS. Laissés : tb-001 et 0,98, pas de vérifie après -067, 3 Approfondir.
  - [ ] Vérifier sur de vraies calculatrices les touches indiquées pour la loi binomiale —
    chemins TI (binomFdp, binomFRép, table), Casio (BINOMIAL ou BINM, Lower/Upper selon le
    modèle) et NumWorks (application Probabilités) dans `l-loi-binomiale-050`, `-052`,
    `-054` : jugés exacts par le relecteur, mais jamais essayés sur un appareil.
  - [ ] Une planche de Galton animée (les billes tombent, l'histogramme se forme) — souhait
    de l'auteur du cours de Loi binomiale ; à faire quand les figures animées existeront.
  - [x] Maintenant que « Sommes de variables aléatoires » (ch. 15) est écrit, ajouter aux types bac
    de Loi binomiale les questions « en moyenne, combien… » (espérance np) que le chapitre
    ne peut pas encore poser.
    Fermé le 2026-12-07 sans être fait : impossible tel quel, ces questions demandent un chapitre qui vient plus tard dans l'année (règle d'or 5 de la charte, bloqué aussi par le contrôle de couverture). Remplacé par l'item « Proposer les sujets de bac complets… » ci-dessous.
  - [x] Fonctions sinus et cosinus : le cours — fait le 2026-10-24 : 3 notions (le
    chantier en proposait 2, la charte en exige 3 : l'étude de fonction dans un problème
    devient la 3e), priorités mesurées sur 103 sujets, toutes ★ (dérivées et variations 18 %,
    équations et inéquations 0 %, étude de fonction 6 %). 42 blocs dont 7 exemples,
    8 « vérifie », 4 figures neuves (courbes de sin et cos, cercle pour cos(x) = 1/2 et
    sin(x) = −1/2, trapèze dans le demi-cercle), 3 cartes de mémo ; fonction tangente
    (non exigible) en complément seulement ; réglage de la calculatrice en radians (TI,
    Casio, NumWorks). Relecteur : NEEDS_REVISION aux tours 1 et 2, PASS au tour 3 ;
    élève-testeur : 1 bloquant (sin(x) = a avec a négatif), corrigé. Deux ajouts après le
    PASS, demandés par la relecture des exercices et relus avec eux : le changement de
    variable X = 2x (exemple `l-trigonometrie-026` d.) et les crochets en −π et π
    (`-025`). Plafonds dépassés et acceptés : notion 1 (3 exemples, 3 « vérifie » : dériver,
    variations, limite de sin(x)/x), notion 2 (3 « vérifie »).
  - [x] Fonctions sinus et cosinus : les exercices — même session : 14 exercices
    (6 Comprendre, 6 S'entraîner, 2 Approfondir), 6 questions éclair, 4 sujets type bac
    (20 points ; 3 adaptés d'Asie 2026, Amérique du Nord 2025, Antilles-Guyane et centres
    étrangers 2026 ; un original sur une grande roue), 2 figures neuves. Relecteur :
    NEEDS_REVISION aux tours 1 et 2, PASS au tour 3 ; élève-testeur : 2 bloquants
    (encadrer α assez finement, saisie d'une durée), corrigés. Deux coupures (limite
    d'usage), agents repris sans rien perdre. PR : #134. Leçon : lancer exercices et type bac pendant la
    correction du cours a fait gagner du temps, mais la relecture des exercices a renvoyé
    deux retouches au cours (méthode utilisée par un exercice et absente du cours) — à
    l'avenir, demander à l'auteur des exercices de lister les gestes qu'il suppose montrés.
  - [x] Sinus et cosinus, petites retouches — non bloquants laissés ouverts : dans
    `l-trigonometrie-025` étape 2, « les bornes » → « des bornes » ; le « retenir » 029
    reste long (3 à 4 lignes) ; le mini-exemple de l'étape 5 de `-025` (cos(x) < −1/2)
    donne la réponse finale de x-010 q3 (le relecteur propose sin(x) < 1/2) ; x-004 q2 :
    « sens » au lieu de « stricte ou large », `revoir` vers `-025` plutôt que `-026` ; les
    touches du mode radian (`-010`) sont écrites de mémoire, jugées plausibles mais jamais
    essayées sur une calculatrice.
    Fait le 2026-12-07 (PR des petites retouches, #141) : « des bornes », exemple sin(x) < 1/2 dans 025, retenir 029 raccourci, x-004 q2 ; relu PASS. Reste : touches du mode radian jamais essayées sur une calculatrice.
  - [ ] Une animation « point sur le cercle ↔ point sur la courbe » pour sinus et cosinus —
    souhait de l'auteur du cours ; à faire quand les figures animées existeront.
  - [x] Remettre dans les types bac de Sinus et cosinus les questions retirées des sujets
    adaptés — tb-004 (deux affirmations sur les équations différentielles) : possible
    maintenant que « Primitives, équations différentielles » est écrit ; tb-002 (partie B :
    intégration par parties, aire) possible aussi depuis que « Calcul intégral » est écrit (#138). Voir leurs notes
    `adaptation`.
    Fermé le 2026-12-07 sans être fait : impossible tel quel, ces questions demandent un chapitre qui vient plus tard dans l'année (règle d'or 5 de la charte, bloqué aussi par le contrôle de couverture). Remplacé par l'item « Proposer les sujets de bac complets… » ci-dessous.
  - [x] Primitives, équations différentielles : le cours — fait le 2026-10-26 : 5 notions au
    lieu des 4 proposées (« primitives » coupées en deux : reconnaître ou vérifier une
    primitive, puis la calculer), priorités mesurées sur 103 sujets (y' = ay 54 % → ★★★ ;
    primitive 25 %, relevée d'un cran car la résolution de y' = ay en dépend → ★★★ ; calcul
    21 %, y' = ay + f 21 %, y' = ay + b 27 % sur les 63 sujets où elle était au programme
    → ★★). 74 blocs dont les 2 démonstrations exigibles (deux primitives diffèrent d'une
    constante, résolution de y' = ay), 14 exemples, 12 « vérifie », 10 cartes de mémo,
    3 figures ; méthode d'Euler (y' = f et y' = ay + b) avec programme Python et deux pas à
    la main ; équation logistique en complément ; aucune intégrale (ch. 14). Relecteur PASS
    aux tours 1, 2 et 3 (ciblés) ; élève-testeur CLAIR (12/12 « vérifie », 14 gênes
    corrigées).
  - [x] Primitives, équations différentielles : les exercices — même session : 31 exercices
    (13 Comprendre, 14 S'entraîner, 4 Approfondir), 16 questions éclair, 4 sujets type bac
    (23 points, adaptés de Polynésie 2022, Métropole juin et septembre 2026, et un vrai-faux
    tiré de six sujets ; valeur moyenne retirée de tb-002, notée dans `adaptation`).
    Relecteur NEEDS_REVISION au tour 1 (un choix de QCM juste compté faux ; des réponses
    attendues en fraction alors que la consigne laissait croire qu'un décimal suffisait),
    PASS au tour 2 ; élève-testeur CLAIR (13/13 en Comprendre). Coût : 70,5 $ pour les deux
    parties, avec deux coupures (limite des 5 h, puis limite de la semaine) ; agents repris
    sans rien perdre. PR : #136, fusionnée par la session à la demande de Thibaud. Leçon :
    relecture des exercices, test « élève » et relecture ciblée du cours lancés ensemble,
    puis un seul tour à trois correcteurs : 5 relectures en tout.
  - [x] Primitives et équations différentielles, petites retouches — non bloquants laissés
    ouverts (relecture du tour 2, 2026-10-26) : dans `l-primitives-equations-differentielles-057`
    étape 1, « ou quand l'énoncé te la demande » (le « la » peut se lire « la solution
    exacte » : écrire « demande cette méthode ») ; le piège `-074` sépare la propriété 066 de
    son exemple 067 (le placer après 067) ; x-031 q2, le 3e indice désigne presque la bonne
    courbe ; x-031, la lettre F désigne d'abord une primitive quelconque, puis une primitive
    précise.
    Fait le 2026-12-07 (PR des petites retouches, #141) : cours et exercices polis (indice de x-031) ; relu PASS.
  - [x] Recompter ce qui tombe au bac pour l'équation y' = ay + f — dans
    `content/terminale/maths/annales.json`, les sessions 2022-2023 excluent les lignes
    `bo-m-primitives-03`, `-05` et `-08` mais pas `-06`, `-09` ni `-10`, alors qu'aucun sujet
    de ces sessions ne les mobilise ; les notions y' = ay + b et y' = ay + f sont donc
    comptées sur 103 sujets au lieu de 63.
    À confier à `annales-indexeur`, puis relancer `frequences-annales.mjs` et recopier les
    chiffres dans `notions.json` (priorités inchangées d'après l'architecte).
    Fait le 2026-12-07 (PR des petites retouches, #141) : recompté : 22 sujets sur 63 (Euler, bo-m-primitives-10, exclu en 2022-2023 ; s'il était gardé, y' = ay + b tomberait à 17/103).
  - [x] Calcul intégral : le cours — fait le 2026-10-29 : 6 notions au lieu des 5
    proposées (« propriétés » coupées en deux : encadrer une intégrale, puis aire entre deux
    courbes et valeur moyenne), priorités mesurées sur 51 sujets (calcul par primitive 84 %,
    intégration par parties 55 % → ★★★ ; aire 45 %, relevée d'un cran car le calcul en
    dépend → ★★★ ; propriétés 27 %, entre deux courbes 31 % → ★★ ; suites d'intégrales
    14 % → ★). 94 blocs dont les 2 démonstrations exigibles (théorème fondamental pour f
    croissante, intégration par parties), 17 exemples, 15 « vérifie », 10 cartes de mémo,
    7 figures, 3 programmes Python (rectangles, Monte-Carlo, Brouncker). Relecteur PASS
    aux tours 1 et 2 (ciblé) ; élève-testeur À_CLARIFIER (Brouncker), corrigé et relu.
  - [x] Calcul intégral, petites retouches du cours — non bloquants laissés ouverts
    (relecture du tour 2, 2026-10-29) : carte `m-integration-crochet`, « il peut être
    négatif » → « l'intégrale peut être négative » ; `l-integration-094`, la transition
    « Une autre suite approche une intégrale » est inexacte ; 005 d invoque la continuité
    d'une composée que le rappel 002 ne pose pas ; 017, « (sₙ) croît, (Sₙ) décroît » ne se
    lit pas sur les formules ; légende de 004 sans la formule du bac « délimité par la
    courbe, l'axe et les droites x = a, x = b » ; aucun « vérifie » sur la règle
    « aire = −∫f » (091) ; deux phrases de plus de 25 mots (005 e, carte de l'aire).
    Fait le 2026-12-07 (PR des petites retouches, #141) : cours poli (crochet, 094, 005 d, 017, légende 004, nouveau vérifie 095), carte de Chasles coupée en deux phrases ; relu PASS.
  - [ ] Deux animations pour le calcul intégral — souhait de l'auteur du cours : un curseur
    sur n qui resserre les rectangles sous la courbe, et un point mobile qui fait grandir
    l'aire F(x) ; à faire quand les figures animées existeront.
  - [x] Calcul intégral : les exercices — fait le 2026-10-30 dans la session du cours :
    33 exercices (14 Comprendre, 15 S'entraîner, 4 Approfondir), 20 questions éclair,
    4 sujets type bac (23 points, adaptés de Métropole juin 2025, Métropole septembre 2025,
    centres étrangers 2026 et Amérique du Nord 2024). Relecteur NEEDS_REVISION aux tours 1
    (deux gestes notés au type bac que rien ne préparait : énoncés guidés, cours inchangé)
    et 2 (une phrase fausse sur les primitives de (ln x)ⁿ), PASS au tour 3 ; élève-testeur
    À_CLARIFIER (un indice inutile, une marche trop haute), corrigé et relu ; 14/14 en
    Comprendre, 20/20 en éclair. Une coupure (limite des 5 h), agent repris sans perte. Coût : 76,6 $ pour les deux parties. PR : #138, fusionnée par la session à la demande de Thibaud.
  - [x] Calcul intégral, petites retouches des exercices — non bloquants laissés ouverts
    (relecture du tour 3, 2026-10-30) : x-027 q3, choix 4, « la méthode » → « la méthode
    d'intégration par parties » ; tb-001 A.3, écrire « strictement croissante » ; tb-001
    C.2 reprend l'exemple `l-integration-072` du cours (question du vrai sujet, gardée).
    Fait le 2026-12-07 (PR des petites retouches, #141) : x-027 q3 et tb-001 A.3 ; relu PASS.
  - [ ] Une erreur technique sur la page « Type bac » : un lien est placé dans un autre lien
    (avertissement React `validateDOMNesting` : `<a>` dans `<a>`, relevé par
    `controle-rendu.mjs` sur derivation-convexite, premier type bac avec un lien de source
    et des figures) — sans effet visible, à corriger dans une session d'interface.
  - [x] Sommes de variables aléatoires, concentration, loi des grands nombres : le cours —
    fait le 2026-11-02 : 6 notions (priorités mesurées sur les annales : espérance d'une
    somme ★★ 43 %, variance ★★ 33 %, loi binomiale ★★ 49 %, Bienaymé-Tchebychev ★★ 45 %,
    échantillon ★ 19 %, concentration et loi des grands nombres ★ 16 %), 72 blocs dont la
    démonstration exigible E et V de la loi binomiale, 8 cartes de mémo, une figure
    (loi ℬ(16 ; 0,5) et écarts à l'espérance). Relecteur NEEDS_REVISION au tour 1 (une
    phrase fausse : la probabilité ne croît pas toujours avec n), PASS aux tours 2 et 3 ;
    élève-testeur CLAIR (12/12), 13 gênes levées. Couverture sans écart.
  - [x] Sommes de variables aléatoires : les exercices — même session : 36 exercices
    (16 Comprendre, 15 S'entraîner, 5 Approfondir), 17 questions éclair, 4 sujets type bac
    (23 points, adaptés de Métropole 2025 et 2026, Nouvelle-Calédonie 2025,
    Antilles-Guyane 2026). Relecteur PASS aux tours 1 et 2 ; élève-testeur À_CLARIFIER
    (1 énoncé ambigu, x-025) corrigé ; 16/16 en Comprendre, 17/17 en éclair. Une coupure
    (limite des 5 h), agents repris sans perte.
  - [x] Sommes de variables aléatoires, petites retouches — non bloquants laissés ouverts :
    explication de la question éclair sur la loi des grands nombres trop longue (retirer
    « , et celle qu'elle en soit à moins de δ tend vers 1 ») ; « strictement croissante »
    dans x-027 q4 et x-034 q4 ; « La même exécution affiche… » dans x-026 q5 ; cas
    d'égalité dans x-036 q3 ; cours 015 « deux dés à quatre faces », 039 dire d'où vient
    le calcul exact, 041 « constater qu'il est proche de σ/√n ». Rapports : relecture
    exercices tour 2, cours tour 3, session du 2026-11-02.
    Fait le 2026-12-07 (PR des petites retouches, #141) : cours 014, 015, 039, 041, 051, 063, exercices x-026, x-027, x-034, x-036, question éclair loi des grands nombres ; relu PASS après correction.
  - [x] Montrer dans le cours de Sommes de variables aléatoires trois gestes que seuls les
    indices expliquent — gênes de l'élève-testeur : un événement d'un seul côté
    (X ≥ 191) ramené à un écart (méthode `l-…-051`), la résolution de l'inéquation en δ,
    la variance nulle d'une constante ; et un exercice de marche 2 sur le geste
    « M ≥ 0 donc (M < 5) = (−1 < M < 5) » demandé dans tb-004 q2b.
    Fait le 2026-12-07 (PR des petites retouches, #141) : les trois gestes montrés dans le cours (051, 039, 063), nouvel exercice x-037 sur le geste « X ≥ 0 », lui aussi montré dans 051 ; relu PASS après correction.
  - [ ] (P3) Proposer les sujets de bac complets dans le chapitre où tout a été vu — les
    questions retirées des sujets adaptés (Récurrence, Dénombrement pour la loi binomiale,
    Vecteurs, Orthogonalité, Loi binomiale, Sinus et cosinus) ne peuvent pas revenir dans leur
    chapitre : elles demandent un chapitre ultérieur (règle d'or 5, contrôle `chapitre-ulterieur`).
    Les reprendre en entier dans le type bac du chapitre le plus tardif concerné (pistes :
    an-2025-amerique-nord-j2 ex. 4 dans `integration`, an-2026-antilles-guyane-j2 ex. 3 dans
    `primitives-equations-differentielles`, sujets de géométrie dans `equations-espace`), via
    tle-auteur-bac + tle-relecteur. Et reformuler les notes `adaptation` qui disent « à remettre
    quand le chapitre sera écrit » (l'élève les voit) : dire où trouver le sujet complet.
  - [ ] Deux animations pour Sommes de variables aléatoires — souhait de l'auteur du cours :
    une marche aléatoire qui avance pas à pas, et l'histogramme des moyennes simulées qui
    se resserre quand n grandit ; quand les figures animées existeront.
  - [x] La bonne réponse des QCM est le plus souvent le premier choix, sur tout le site —
    relevé par le relecteur : 26 QCM sur 35 dans Sommes de variables aléatoires (Continuité
    100 %, Calcul intégral 86 %) ; l'interface ne mélange pas les choix. Mélanger à
    l'affichage (session d'interface), voir aussi l'item des QCM de Continuité ci-dessus.
    Fait le 2026-12-07 (PR des corrections d'affichage, #142) : les QCM de terminale mélangent leurs choix à l'affichage (`ordreDesChoix`, stable par question ; la correction suit la lettre affichée) ; ordre d'origine gardé quand la correction cite une lettre (« la proposition B ») ou qu'un choix renvoie aux autres. Les QCM de première mélangeaient déjà (`QcmRunner`).
  - [x] Physique-chimie, Décrire un mouvement : le cours et les exercices — 4 notions, 50 blocs,
    6 cartes de mémo ; 28 exercices, 16 questions éclair, 3 exercices type bac (16 points) ;
    relecteur PASS, élève-testeur, couverture sans écart. Fait le 2026-12-14. PR : #144.
  - [x] Physique-chimie, Méthodes physiques d'analyse (absorbance, conductivité, spectres) : le
    cours et les exercices — 4 notions, 61 blocs, 8 cartes de mémo ; 26 exercices, 15 questions
    éclair, 4 exercices type bac (23 points) ; spectres tracés en SVG ; relecteur PASS au 3e
    tour, élève-testeur CLAIR (cours et exercices). Fait le 2026-12-14. PR : #144.
  - [x] Physique-chimie, Deuxième loi de Newton, champ uniforme : le cours et les exercices —
    5 notions, 64 blocs, 10 cartes de mémo ; 32 exercices, 19 questions éclair, 4 exercices
    type bac (22 points) ; relecteur PASS, élève-testeur CLAIR (cours) puis exercices corrigés.
    Fait le 2026-12-14. PR : #144.
  - [ ] Cacher aussi les réponses des « vérifie » quand l'élève-testeur lit un cours —
    `scripts/sans-reponses.mjs` ne traite pas `cours.json` (ni les blocs « vérifie ») : le
    testeur du cours de Newton avait la réponse juste en dessous. DoD : option `--partie cours`,
    test, `/tle-chapitre` à jour.
  - [ ] Méthodes physiques d'analyse : ajouter le renvoi « revoir » de tb-analyse-physique-004
    q5a/q5b (incertitude, chiffres significatifs) quand la page « Méthodes » de physique-chimie
    sera écrite.
  - [ ] Deuxième loi de Newton : un widget « lancer » (régler v₀ et α, voir la parabole) —
    souhait de l'auteur du cours, quand les figures animées existeront.
  - [ ] Décrire un mouvement : vue de dessus facultative pour tb-mouvement-003 (figure).
  - [ ] Deuxième loi de Newton : petites retouches laissées par le relecteur, non bloquantes —
    renvoi de x-022 q3 et x-007 q1 vers l-035 (qui montre maintenant le sommet) ; 3e indice de
    x-029 q1 trop direct ; rappel l-013 « frottements opposés au mouvement » plus étroit que
    la correction de x-019 ; « canon » non défini dans x-032 q1. Rapport :
    tour 2 de la relecture des exercices.
- [x] (P2) Compter ce qui tombe vraiment au bac de maths — `annales-indexeur` sur les sujets
  2021-2026 **de tous les lieux d'examen** (métropole, centres étrangers, Amérique du Nord et
  du Sud, Asie, Polynésie, Nouvelle-Calédonie, Antilles-Guyane, La Réunion, sujets de secours
  publiés) → `content/terminale/maths/annales.json` (objet `{ complet, depuis, sujets }`) ;
  `scripts/frequences-annales.mjs <matiere> <chapitre>` (par notion : sujets où au moins une
  de ses lignes est mobilisée, sur les sujets où elle pouvait tomber — sessions 2021-2023
  limitées à leur périmètre, relevé ligne à ligne dans le référentiel maths § 4 ; refuse de
  publier tant que l'index n'est pas
  complet) ; priorités des chapitres déjà écrits recalculées (`tle-architecte`, mode
  `priorites`).
  Prérequis : référentiel maths ; sujets sur apmep.fr (`docs/sources-officielles.md`).
  DoD : index complet, rapport de fréquences dans la PR.
  Livré le 2026-09-28 : 103 sujets (2021-2026, tous lieux, secours et sujet dévoilé compris ;
  sujets 0 et recueils écartés), 423 exercices, indexés en 12 lots par `annales-indexeur` sur
  les sources LaTeX de l'APMEP (`scripts/annales-apmep.mjs`) ; `annales.json` `complet: true`,
  `exclus` des sessions 2021-2023 tirés du référentiel § 4 ;
  `scripts/frequences-annales.mjs` (par chapitre, notion, ligne ; refuse un index incomplet),
  testé. Compte rendu, règles de rattachement et doutes : `chantiers/terminale/annales-maths.md`.
  Aucun chapitre écrit : rien à recalculer. À refaire après les sessions de novembre 2026
  (Amérique du Sud, Nouvelle-Calédonie) : `complet` à false, indexer, remettre à true.

- [ ] (P3) Compter ce qui tombe vraiment au bac de physique-chimie — même travail.

- [x] Terminale : garder ce que l'élève a fait d'une visite à l'autre — un exercice n'était
  retenu qu'une fois **toutes** ses questions faites (et revenait vierge) ; la lecture du cours ne
  se voyait nulle part ; les questions éclair déjà réussies revenaient à chaque série. Correctif :
  chaque question est retenue dès qu'elle est faite (`questions` sous `btm-2027-` / `bpc-2027-`,
  clé `<exercice>::<question>`), l'exercice rouvert reprend ses réponses (« Déjà réussie » sur les
  questions vérifiées) et la liste dit « En cours » ; « ✓ Cours lu » sur les notions ouvertes et
  « cours lu : n notions sur N » sur l'aperçu ; série éclair figée à son début, sans les questions
  déjà réussies (« Tout refaire » quand il n'en reste plus). La mémoire elle-même fonctionnait.
  DoD : `node scripts/verify.mjs` OK. Session du 2026-10-08.

**Phase 5 — réviser et donner envie**

- [ ] (P3) Faire revenir les questions au bon moment — répétition espacée des questions éclair
  (1, 3, 7, 14, 30 jours), « tes questions du jour » sur l'accueil de la matière, « mes
  erreurs » rejouables.
- [ ] (P3) Réviser pour le bac en commençant par l'essentiel — page `/terminale/<matiere>/reviser` :
  incontournables puis fréquents, tous chapitres, selon ce que l'élève maîtrise déjà.
- [ ] (P3) Passer des sujets complets de terminale chronométrés — maths 4 h, physique-chimie
  3 h 30 ; réutilise `BacBlancRunner` ; format pris dans le référentiel.
- [ ] (P3) Comprendre en manipulant : figures animées — composants JSXGraph chargés à la
  demande (suite qui converge, tangente, valeurs intermédiaires, aire sous une courbe, loi
  binomiale ; projectile, charge d'un condensateur, courbe de titrage), appelés par le bloc
  `anime` du cours.
- [ ] (P3) Préparer l'épreuve pratique de physique-chimie — espace
  `/terminale/physique-chimie/pratique` : capacités expérimentales, protocoles commentés,
  incertitudes.
- [ ] (P3) Imprimer le mémo d'un chapitre sur une page — feuille de style d'impression, sans
  dépendance.
- [ ] (P3) Sur la liste des sujets type bac, rendre le lien « D'après … » utilisable — chaque
  carte d'exercice est un lien, et la source citée dedans en est un autre : un lien dans un
  lien, que le navigateur gère mal (avertissement React `validateDOMNesting`, vu sur
  Dénombrement et Récurrence). `SourceDeLExercice` (`src/components/terminale/FicheExercice.tsx`)
  appelé dans la carte de `TypeBacPage.tsx` : afficher la source sans lien dans la carte (le
  lien reste sur la page de l'exercice). DoD : plus d'avertissement, `node scripts/verify.mjs` OK.

## Corriger le contenu réglementaire (vérification du 2026-09-23)

> Chaque item corrige une affirmation fausse (F) ou imprécise (I) relevée dans
> [`chantiers/verification-contenu-bac-2027.md`](chantiers/verification-contenu-bac-2027.md) ;
> les numéros renvoient au tableau du rapport, qui donne l'extrait officiel et l'adresse.
> DoD commune : texte corrigé et sourcé sur le texte officiel en vigueur pour 2027,
> `node scripts/verify.mjs` OK. Tous les items sont traités (PR #76 et #92).

- [x] Ne plus dire que la calculatrice est autorisée en spécialité maths — c'est le sujet qui
  le précise le jour même. `content/bac/epreuves.json` ep-spe-maths · resume (n° 29, F).
  Source à citer : note du 11-9-2026 MENE2622642N.
  Fait le 2026-09-27 dans la PR de vérification : « Le sujet précise si la calculatrice est
  autorisée » ; `s-spe-maths` pointe la note de 2026. `node scripts/verify.mjs` OK, 222 tests.
  PR : #76.
- [x] Afficher la mention « très bien avec les félicitations du jury » à partir de 18 — c'est
  une mention officielle, pas une décision libre du jury. `content/bac/mentions.json` :
  me-felicitations (libellé officiel, `resume`, retirer `reglementaire: false`), me-tres-bien
  `plafond: 18` ; textes en dur `src/routes/outils/LeBacPage.tsx:407` et
  `src/routes/outils/SimulateurPage.tsx:132` ; source s-presentation-bac (n° 50 I, n° 51 F).
  Mettre à jour les tests du simulateur qui portent sur les paliers.
  Fait le 2026-09-27 dans la PR de vérification : félicitations sur l'échelle de 0 à 20 (nom
  court « Félicitations » par le champ `court`, le libellé officiel restant pour le simulateur),
  très bien plafonné à 18 ; `reglementaire` retiré du schéma, du type, des deux pages et du test
  des paliers (les seuils du simulateur n'ont pas bougé, ses tests passent tels quels).
  `node scripts/verify.mjs` OK, 222 tests. PR : #76.
- [x] Donner les dates officielles de la partie pratique de physique-chimie : du 1er au 4 juin
  2027 — publiées au BO spécial n° 2 du 25 août 2026. `content/bac/calendrier.json`
  ca-pratique-physique-chimie (`precision: periode`, source s-calendrier-2027) ;
  `content/bac/epreuves.json` ep-spe-physique-chimie · quand, detail (n° 40, F).
  Fait le 2026-09-27 dans la PR de vérification. `node scripts/verify.mjs` OK, 222 tests.
  PR : #76.
- [x] Remplacer les textes officiels périmés cités en source — `content/bac/sources.json` :
  s-spe-physique-chimie → MENE2622644N (texte de 2020 abrogé, n° 63 F) ; s-spe-maths →
  MENE2622642N (n° 62 I) ; s-eam-bo → note du 10 juin 2025 MENE2515469N et arrêté du 10 juin
  2025 JORFTEXT000051714285, le texte cité valant pour la session 2028 (n° 60 F) ; s-mentions →
  s-presentation-bac, la brochure citée datant de 2005 (n° 67 F) ; libellés « BO spécial n° 4
  du 17 septembre 2026 » (n° 64 I) ; note de s-eps sans « coefficient 6 » (n° 65 I). Au passage,
  ajouter les sources manquantes des lignes vraies mais mal sourcées (n° 12, 20, 30, 32, 34, 48,
  53, 54), dont la note de philosophie MENE2622661N.
  Fait le 2026-09-27 dans la PR de vérification : les quatre textes remplacés (`s-eam-bo` → note
  du 10-6-2025, BO n° 24 du 12 juin 2025, qui vaut « pour les épreuves présentées au titre de la
  session 2027 » ; `s-mentions` retirée, ses entrées citent `s-presentation-bac`) et les dates
  des BO complétées. Reste l'item suivant. `node scripts/verify.mjs` OK, 222 tests. PR : #76.
- [x] Compléter les sources de quelques lignes du mode d'emploi — la note de `s-eps` parle d'un
  « coefficient 6 » que le texte EPS ne donne pas (n° 65, I) ; lignes vraies mais mal sourcées
  (n° 12, 20, 30, 32, 34, 48, 53, 54), dont la note de philosophie MENE2622661N à déclarer.
  Fait le 2026-09-28. `node scripts/verify.mjs` OK, 222 tests. PR : #92.
- [x] Écrire que les maths anticipées comptent pour la session 2027, pas 2026 — ep-maths-anticipee
  · detail et note de s-eam (n° 26, F).
  Fait le 2026-09-28. `node scripts/verify.mjs` OK, 222 tests. PR : #92.
- [x] Grand oral : dire que l'échange porte sur le programme « en lien avec ta question » — le
  texte limite l'interrogation au lien avec le premier temps. `content/terminale/grand-oral/`
  deroule.json gt-echange, entretien.json go-ent-cours (n° 83, I).
  Fait le 2026-09-27 dans la PR de vérification : « en lien avec ton exposé ».
  `node scripts/verify.mjs` OK, 222 tests. PR : #76.
- [x] Grand oral : donner les trois façons autorisées de construire ses deux questions, et ce qui
  arrive si elles ne sont pas conformes — une sur chaque spécialité, une sur une spécialité et
  une transversale, ou deux transversales ; sinon pas d'épreuve, puis 0 à la session de
  remplacement. epreuve.json go-epreuve-questions (n° 69, I) ; remarque « question non
  conforme » du rapport.
  Fait le 2026-09-27 dans la PR de vérification. `node scripts/verify.mjs` OK, 222 tests.
  PR : #76.
- [x] Grand oral : dire ce qui est permis dans la salle — de quoi écrire, et un tableau si on le
  souhaite. epreuve.json go-epreuve-preparation-du-jour · conseil ; la page annonce « ce qui est
  autorisé » (`src/routes/terminale/grand-oral/EpreuvePage.tsx:66`) sans le dire (n° 78, I).
  Fait le 2026-09-28. `node scripts/verify.mjs` OK, 222 tests. PR : #92.
- [x] Grand oral : ne plus présenter le projet d'orientation comme une attente du jury — le texte
  de 2026 demande seulement pourquoi la question a été choisie « pendant sa formation ».
  entretien.json go-ent-orientation ; `src/components/grand-oral/QuestionForm.tsx:125-126` ;
  catégorie de relances « Ton projet » (n° 86, I).
  Fait le 2026-09-28. `node scripts/verify.mjs` OK, 222 tests. PR : #92.
- [x] Grand oral : trois nuances sur la page « L'épreuve » — grille « sur laquelle le jury peut
  s'appuyer » et non « qu'il utilise » (go-epreuve-note, n° 80 I) ; jury pas forcément
  non spécialiste (go-epreuve-jury · conseil, n° 75 I) ; les sept critères, et non quatre,
  dans le mode d'emploi du bac (ep-grand-oral · detail, n° 36 I).
  Fait le 2026-09-28. `node scripts/verify.mjs` OK, 222 tests. PR : #92.
- [x] Rattrapage : prévenir qu'on ne peut pas choisir deux fois les maths — spécialité et épreuve
  anticipée s'excluent au second groupe. `src/routes/outils/LeBacPage.tsx:419-424`, source
  s-presentation-bac (n° 52, I).
  Fait le 2026-09-27 dans la PR de vérification : carte « Entre 8 et 10 » ; ses deux cartes
  citent `s-presentation-bac`. `node scripts/verify.mjs` OK, 222 tests. PR : #76.
- [x] Calendrier : dire que ses deux écrits de spécialité tombent le mercredi 16 et le jeudi
  17 juin — annexe III du calendrier 2027 : maths et physique-chimie n'ont pas d'épreuve le
  vendredi 18. calendrier.json ca-specialites · detail (n° 45, I) ; ca-grand-oral : la date
  figure sur la convocation (n° 46, I).
  Fait le 2026-09-28. `node scripts/verify.mjs` OK, 222 tests. PR : #92.
- [x] Notes de première : écrire « connues » plutôt que « définitives » — les notes anticipées
  restent provisoires jusqu'au jury, et la commission d'harmonisation peut modifier les
  moyennes. co-specialite-abandonnee · profilNote, co-francais-ecrit · comment,
  ep-francais-ecrit · detail, ca-epreuves-anticipees-2026 · detail,
  `src/routes/outils/LeBacPage.tsx:329` et `:336` (n° 8, 22, I).
  Fait le 2026-09-28. `node scripts/verify.mjs` OK, 222 tests. PR : #92.
- [x] Physique-chimie : ne plus dire que c'est la seule épreuve pratique du bac — SVT, NSI et
  sciences de l'ingénieur en ont aussi une ; c'est la seule de ses épreuves.
  co-specialite-physique-chimie · comment (n° 17, I).
  Fait le 2026-09-28. `node scripts/verify.mjs` OK, 222 tests. PR : #92.

## Outillage (2026-10-09)

- [x] Claude propose de changer de modèle ou d'effort au premier message — si le choix de départ
  paraît mal adapté à la demande, une question en français te laisse accepter ou garder.
  Actif dans les sessions cloud de ce repo une fois la PR mergée (`main`).
  Mod `.claude/mods/choix-modele/`, déclaré dans `.claude/settings.json`
  (`extraKnownMarketplaces` + `enabledPlugins`) et `.claude-plugin/marketplace.json` ;
  `claude plugin validate` et `claude plugin test` OK. Non vérifié en conditions réelles.
- [ ] Les PR prêtes ne se fusionnent pas seules — deux fois de suite (Loi binomiale PR #132,
  Sinus et cosinus PR #134), la PR est restée ouverte plus de 50 minutes alors que la règle
  « repo sans CI » de `CLAUDE.md` § 0 était remplie (section `## Vérification` présente,
  `mergeable_state: clean`, seuls les contrôles Netlify, neutres) ; fusionnée chaque fois par
  la session à la demande de Thibaud. Trouver ce qui doit déclencher la fusion automatique
  (flotte, `pr-ready.yml`, réglage « auto-merge » du dépôt) et le réparer, ou corriger la règle
  dans `CLAUDE.md`. DoD : la prochaine PR de chapitre fusionne seule, ou la règle dit la vérité.
  Piste trouvée le 2026-10-26 (PR #136) : activer la fusion automatique répond « Auto-merge
  is not enabled for this repository » — le réglage du dépôt Settings → General → Pull
  Requests → « Allow auto-merge » est éteint (à allumer par Thibaud). Troisième fois : PR #136,
  fusionnée par la session à la demande de Thibaud le 2026-10-27.
