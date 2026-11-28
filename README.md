# Correction EPPCS – N'EPS numérique

PWA de correction des copies de Spécialité EPPCS (1ère et Terminale), construite sur le modèle de l'application CA1 Demi-fond (même interface, même code enseignant, mêmes échanges par QR et mêmes fiches PDF).
Romain CHAUVIRE et Emilie BIDAULT.

## Principe
1. L'enseignant indique pour chaque **élément attendu** de la méthode s'il est ✗ absent, ◐ partiel (ou présent mais **non référencé**) ou ✓ présent (ou **référencé**).
2. La **grille d'évaluation** se remplit seule : niveau suggéré (N1 à N4) et points dans la fourchette du niveau. L'enseignant peut choisir un autre niveau ou les points exacts (pas de 0,25, 0,5 ou 1 point, réglable par grille). « ↺ Calcul auto » revient au calcul.
3. Les **appréciations** sont rédigées automatiquement : un commentaire par compétence (comme dans le tableau de notes) et une appréciation générale avec les points forts, les priorités et, si l'accroche manque, une piste tirée de la banque d'accroches de l'axe du devoir. Chaque texte reste modifiable (« ↺ régénérer » pour revenir au texte automatique).

## Espace enseignant (code 0000 par défaut)
1. **Classes et élèves** : création, saisie, import d'une liste (copier-coller depuis Pronote ou un tableur, fichier CSV).
2. **Répertoire des sujets** : devoirs classés par thème du programme, avec consigne, documents, mots-clés, corrigé, liens (Drive, ENT). « ⧉ Réutiliser » duplique un sujet pour une autre classe ou l'année suivante ; « 🗄 Archiver » le garde sans l'afficher.
3. **Corriger les copies** : liste de la classe avec l'état de chaque copie, puis écran de correction (éléments attendus | grille | appréciations), copie suivante en un geste.
4. **Auto & co-évaluation** : QR du devoir pour les tablettes élèves, récupération des évaluations par QR, tableau de comparaison (note du professeur, auto-évaluation, co-évaluation, écart).
5. **Bilans et exports** : tableau des notes par critère, analyse de classe (moyennes par critère, éléments les plus souvent manqués pour la correction collective), fiches PDF (une page A4 par élève), bilan de classe PDF, CSV pour le tableur ou Pronote, copie des appréciations.
6. **Paramétrage** :
   - **Méthodologie** : piliers (Introduction, Développement, Conclusion, Forme…) et éléments attendus, tous modifiables : intitulé, formulation élève « J'ai… », type (présent/absent ou référencé), facultatif, et les phrases de l'appréciation (point fort, à consolider, conseil). Deux modèles : *Analyse de documents (1ère)* d'après le dossier méthodologique, et *Dissertation (Terminale)*, modèle à adapter.
   - **Grilles** : compétences, critères, points, 4 niveaux (texte « J'ai… », détail enseignant, fourchette de points), liens pondérés avec les éléments attendus, phrases d'ouverture, appréciation selon la note. Modèle fourni : la grille professeur détaillée /20.
   - **Accroches** : banque 2026-2027 (85 accroches classées par axe), recherche, ajout.
   - **Réglages**, **code enseignant**, **sauvegarde / restauration**, export et import du paramétrage seul (pour le partager avec un collègue).
   - Chaque devoir garde **sa propre copie** de la méthodologie et de la grille : « ✎ Personnaliser pour ce devoir » ne modifie pas le paramétrage général.

## Côté élèves
- **Sur l'appareil de l'enseignant** : accueil → « 🙋 Élèves sur cette tablette » (l'espace enseignant se verrouille). Les évaluations vont directement dans le devoir.
- **Sur des tablettes élèves** : au premier lancement, choisir « Tablette élève », puis « 📷 Recevoir un devoir » et scanner le QR (ou importer le fichier). L'élève choisit **Je m'auto-évalue** ou **Je co-évalue** (son nom, puis la copie du camarade), coche les éléments avec la formulation « J'ai… », choisit la phrase de la grille qui décrit le mieux la copie, et obtient une note estimée, ses points forts et des conseils de méthode. En fin de séance : « 📤 Envoyer à l'enseignant ».

## Mise en ligne
L'installation et le mode hors connexion demandent une adresse **https**.
- **GitHub Pages**, **La Forge (GitLab Pages)** avec le fichier `.gitlab-ci.yml` fourni, ou **Netlify Drop** : déposez le dossier tel quel.
- Installation : iPad → Safari → Partager → « Sur l'écran d'accueil » ; Android → bouton « 📲 Installer ».

## Données
Tout est enregistré sur l'appareil (aucun envoi sur internet). La démo contient des élèves fictifs. Pour changer d'appareil : Paramétrage → Code & sauvegarde → 💾 Exporter une sauvegarde, puis Restaurer sur l'autre appareil.

## Mise à jour
Remplacez les fichiers puis changez `VERSION` dans `sw.js` (par exemple `correction-eppcs-v2`) pour forcer le rechargement. Les données sont conservées.
