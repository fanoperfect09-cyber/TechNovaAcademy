(() => {
  const requestedCourse = new URLSearchParams(location.search).get("course");
  const course = requestedCourse || document.body.dataset.course || "html";
  const storageKey = "technova-progress-v1";
  const challengeStorageKey = "technova-course-challenges-v1";

  const courseData = {
    html: {
      label: "01 · Les fondations du web", title: "Apprendre HTML", lessonsTotal: "17 chapitres", duration: "3 h 41", color: "HTML", provider: "Grafikart",
      description: "Apprends à structurer une page accessible et compréhensible par tous les navigateurs. C’est le socle indispensable avant d’attaquer le style et l’interactivité.",
      video: "oEAuNzWXRjM", source: "https://grafikart.fr/formations/html", next: "css",
      lessons: [["Introduction", "3 min", "Découvre le rôle de l’HTML dans la création d’un site."], ["La syntaxe", "9 min", "Balises, attributs, ouverture et fermeture : les règles pour écrire une page solide."], ["L’en-tête <head>", "12 min", "Prépare les informations invisibles mais essentielles de ton document."], ["Les éléments textuels", "20 min", "Structure les titres, paragraphes et contenus de ton <body>."], ["Les liens et les images", "34 min", "Relie tes pages et ajoute des médias de manière utile et accessible."], ["TP : premières pages", "27 min", "Mets tes notions en pratique avec ton premier petit site."]],
      quiz: { q: "Quelle balise donne le contenu principal unique d’une page HTML ?", options: ["<main>", "<header>", "<div>"], answer: 0, success: "Exact. La balise <main> contient le contenu principal de la page." },
      exercise: { title: "Brief : page de profil accessible", brief: "Réalise une page de profil pour une développeuse junior. Le contenu doit être exploitable sans CSS et compréhensible au clavier comme avec un lecteur d’écran.", deliverable: "Un fichier index.html valide, publiable tel quel.", requirements: ["Utilise main, header, nav, section et footer de manière cohérente.", "Ajoute une image avec un texte alternatif qui apporte une information utile.", "Crée une navigation interne vers trois sections de la page.", "Contrôle la hiérarchie : un seul h1 puis des h2 dans chaque section."] }
    },
    css: {
      label: "02 · Donner du style", title: "Apprendre CSS", lessonsTotal: "27 chapitres", duration: "10 h 11", color: "CSS", provider: "Grafikart",
      description: "Passe de la structure au design : textes, couleurs, mise en page et adaptation aux écrans de toutes tailles.",
      video: "fwyKJwScbus", source: "https://grafikart.fr/formations/apprendre-css", next: "javascript",
      lessons: [["Présentation du CSS", "5 min", "Comprends le rôle des styles et la relation entre CSS et HTML."], ["Les sélecteurs", "23 min", "Cible précisément les éléments que tu veux mettre en forme."], ["Couleurs, fonds et bordures", "33 min", "Crée une identité visuelle lisible sans perdre le contraste."], ["Le modèle de boîte", "23 min", "Maîtrise les dimensions, marges et espacements de chaque élément."], ["Flexbox et grilles", "47 min", "Organise tes contenus avec des outils de mise en page modernes."], ["Le responsive", "16 min", "Fais en sorte que le site reste agréable sur un téléphone."]],
      quiz: { q: "Quelle propriété permet d’activer une mise en page Flexbox ?", options: ["position: flex", "display: flex", "layout: flex"], answer: 1, success: "Bien vu. display: flex active le conteneur Flexbox." },
      exercise: { title: "Brief : carte produit responsive", brief: "Construis une carte produit vendant un clavier mécanique. Elle doit être lisible et équilibrée sur mobile, tablette et ordinateur.", deliverable: "Une page HTML/CSS avec la carte et une capture aux trois largeurs demandées.", requirements: ["Utilise Grid ou Flexbox sans positionnement absolu pour la structure.", "Conserve un contraste de texte lisible et un état visible au survol du bouton.", "Passe à une seule colonne sous 600 px de large.", "Évite les dimensions fixes qui coupent le contenu à 200 % de zoom."] }
    },
    javascript: {
      label: "03 · Rendre le site vivant", title: "Apprendre JavaScript", lessonsTotal: "23 chapitres", duration: "7 h 28", color: "JavaScript", provider: "Grafikart",
      description: "Ajoute du comportement à tes interfaces : variables, conditions, fonctions, événements et requêtes vers une API.",
      video: "gUYfRJ-v_1Y", source: "https://grafikart.fr/formations/formation-javascript", next: "uiux",
      lessons: [["Pourquoi le JavaScript ?", "4 min", "Situe JavaScript parmi les technologies du développement web."], ["Les variables", "27 min", "Stocke et manipule des informations dans ton programme."], ["Conditions et boucles", "49 min", "Décide quoi faire et répète une action quand il le faut."], ["Les fonctions", "38 min", "Découpe ton code en petites actions réutilisables."], ["Les événements", "25 min", "Réagis aux clics, à la saisie et aux actions de l’utilisateur."], ["Appeler une API avec fetch", "18 min", "Récupère des données pour alimenter tes projets."]],
      quiz: { q: "Quelle méthode permet d’écouter le clic sur un bouton ?", options: ["button.watch('click')", "button.addEventListener('click', ...)", "button.clickListener(...)"], answer: 1, success: "Correct. addEventListener permet d’attacher une réaction à un événement." },
      exercise: { title: "Brief : gestionnaire de tâches persistant", brief: "Développe une mini-application de tâches utilisable sans recharger la page. Elle doit aider une personne à planifier sa journée.", deliverable: "Une page avec ajout, validation, filtre et sauvegarde locale des tâches.", requirements: ["Ajoute une tâche à partir d’un champ texte sans accepter une tâche vide.", "Permets de terminer et de filtrer les tâches actives ou terminées.", "Sauvegarde les données dans localStorage et restaure-les au chargement.", "Affiche un message clair lorsqu’il n’y a aucune tâche dans la liste."] }
    },
    uiux: {
      label: "04 · Concevoir l’expérience", title: "UI/UX Design", lessonsTotal: "117 vidéos", duration: "Playlist complète", color: "UI/UX", provider: "DesignWithArash",
      description: "La playlist UI/UX complète de DesignWithArash est lisible directement ici : découvre Figma, les principes d’interface, le responsive, le prototypage et la constitution d’un portfolio.",
      playlistId: "PLjiHFwhbHYlHSpAflJwjsKAyMaMhASm0F", playlistCount: 117, next: "sql",
      lessons: [["Playlist UI/UX complète", "117 vidéos", "Utilise le lecteur intégré pour parcourir et regarder les 117 vidéos de la playlist, sans quitter TechNova Academy."]],
      quiz: { q: "Quel document aide à représenter le chemin suivi par une personne dans une application ?", options: ["Un parcours utilisateur", "Un fichier CSS", "Une base de données"], answer: 0, success: "Exact. Un parcours utilisateur met en évidence les étapes, les besoins et les éventuels blocages." },
      exercise: { title: "Brief : inscription sans friction", brief: "Conçois le flux d’inscription d’une application d’apprentissage. L’objectif est de permettre à un nouvel élève de créer son compte en moins de deux minutes.", deliverable: "Un parcours utilisateur, trois wireframes et un prototype cliquable dans Figma ou un outil équivalent.", requirements: ["Écris une hypothèse utilisateur et trois questions de recherche avant de dessiner.", "Conçois les écrans : accueil, création de compte et première recommandation de cours.", "Prévois les états d’erreur, le mot de passe masqué et une alternative accessible au seul code couleur.", "Fais tester le prototype à une personne et note au moins trois améliorations à apporter."] }
    },
    sql: {
      label: "05 · Structurer les données", title: "Apprendre et maîtriser SQL", lessonsTotal: "32 vidéos", duration: "Playlist complète", color: "SQL", provider: "Grafikart",
      description: "Apprends à modéliser des données puis à les créer, lire, modifier et relier avec des requêtes SQL solides.",
      playlistId: "PLjwdMgw5TTLXXpRlzDZq7d8iS6YXgnslt", playlistCount: 32, next: "php",
      lessons: [["Playlist SQL complète", "32 vidéos", "Regarde l’intégralité du cours SQL de Grafikart grâce au lecteur intégré, sans ouvrir YouTube."]],
      quiz: { q: "Quelle contrainte garantit qu’une ligne possède un identifiant unique ?", options: ["PRIMARY KEY", "ORDER BY", "LIMIT"], answer: 0, success: "Exact. Une clé primaire identifie chaque ligne de manière unique." },
      exercise: { title: "Brief : base de données de médiathèque", brief: "Modélise une petite médiathèque avec ses livres, ses membres et ses emprunts pour répondre à des recherches courantes.", deliverable: "Un fichier schema.sql comprenant le schéma et quelques requêtes de démonstration.", requirements: ["Crée au moins trois tables avec clés primaires et clés étrangères.", "Ajoute des exemples de données cohérents avec INSERT.", "Écris une requête qui liste les emprunts en cours avec le livre et le membre.", "Ajoute une requête d’agrégation qui compte les emprunts par membre."] }
    },
    php: {
      label: "06 · Construire côté serveur", title: "Apprendre PHP", lessonsTotal: "68 vidéos", duration: "Playlist complète", color: "PHP", provider: "Grafikart",
      description: "Découvre les bases de PHP, la création de pages dynamiques, les formulaires et la connexion à une base de données.",
      playlistId: "PLjwdMgw5TTLVDv-ceONHM_C19dPW1MAMD", playlistCount: 68, next: "python",
      lessons: [["Playlist PHP complète", "68 vidéos", "Regarde les 68 vidéos du cours PHP Grafikart directement dans le lecteur intégré."]],
      quiz: { q: "Quelle approche protège les requêtes SQL des valeurs saisies par une personne ?", options: ["Les requêtes préparées avec PDO", "Concaténer la chaîne SQL", "Masquer le formulaire avec CSS"], answer: 0, success: "Exact. Les requêtes préparées séparent la requête des valeurs et évitent les injections SQL." },
      exercise: { title: "Brief : répertoire de ressources sécurisé", brief: "Développe un petit répertoire PHP de ressources avec recherche et ajout de contenu, sans exposer les données à des injections.", deliverable: "Un mini-projet PHP avec son schéma SQL, un formulaire et une page de liste.", requirements: ["Valide les champs côté serveur et affiche les données avec échappement HTML.", "Utilise PDO et des requêtes préparées pour chaque lecture ou écriture SQL.", "Ajoute une protection CSRF à l’ajout de ressource.", "N’affiche jamais de mot de passe, de clé ou de détail d’erreur technique dans la page."] }
    },
    python: {
      label: "07 · Programmer avec Python", title: "Python Full Course for Beginners", lessonsTotal: "47 chapitres", duration: "6 h 14", color: "Python", provider: "Programming with Mosh",
      description: "Un cours Python complet de Mosh Hamedani, ingénieur logiciel et formateur reconnu. Chaque chapitre ci-dessous lance le bon passage de la vidéo, directement dans TechNova Academy.",
      video: "_uQrJ0TkZlc", next: "exercises",
      lessons: [["Introduction", "00:00", "Découvre le déroulé du cours.", 0], ["Installer Python 3", "01:49", "Installe Python sur ton ordinateur.", 109], ["Premier programme", "06:10", "Exécute tes premières lignes de Python.", 370], ["Exécution du code", "08:11", "Comprends ce qui se passe quand Python exécute un programme.", 491], ["Variables", "13:03", "Stocke des informations dans des variables.", 783], ["Saisie utilisateur", "18:21", "Demande et exploite une information saisie.", 1101], ["Conversion de type", "22:46", "Convertis texte et nombres correctement.", 1366], ["Chaînes de caractères", "29:31", "Manipule du texte avec Python.", 1771], ["Chaînes formatées", "37:36", "Insère des données dans une chaîne lisible.", 2256], ["Méthodes de chaînes", "40:50", "Utilise les méthodes de manipulation du texte.", 2450], ["Opérations arithmétiques", "48:33", "Travaille avec les calculs.", 2913], ["Précédence des opérateurs", "51:33", "Contrôle l’ordre des opérations.", 3093], ["Fonctions mathématiques", "55:04", "Utilise les fonctions mathématiques intégrées.", 3304], ["Instructions conditionnelles", "58:17", "Fais prendre des décisions à ton programme.", 3497], ["Opérateurs logiques", "01:06:32", "Combine plusieurs conditions.", 3992], ["Opérateurs de comparaison", "01:11:25", "Compare des valeurs efficacement.", 4285], ["Convertisseur de poids", "01:16:17", "Construis un premier petit programme utile.", 4577], ["Boucles while", "01:20:43", "Répète une action selon une condition.", 4843], ["Jeu de devinette", "01:24:07", "Mets en pratique les boucles.", 5047], ["Jeu de voiture", "01:30:51", "Construis un exercice interactif simple.", 5451], ["Boucles for", "01:41:48", "Parcours une séquence de données.", 6108], ["Boucles imbriquées", "01:47:46", "Combine des boucles pour traiter des structures complexes.", 6466], ["Listes", "01:55:50", "Organise plusieurs valeurs dans une liste.", 6950], ["Listes 2D", "02:01:45", "Représente des données à deux dimensions.", 7305], ["Méthodes de liste", "02:06:00", "Ajoute, retire et recherche des éléments.", 7560], ["Tuples", "02:13:25", "Découvre les collections immuables.", 8005], ["Dépaquetage", "02:15:34", "Récupère plusieurs valeurs en une opération.", 8134], ["Dictionnaires", "02:18:21", "Associe des clés à des valeurs.", 8301], ["Convertisseur d’émojis", "02:26:21", "Utilise un dictionnaire dans un projet pratique.", 8781], ["Fonctions", "02:30:31", "Découpe ton code en blocs réutilisables.", 9031], ["Paramètres", "02:35:21", "Transmets des informations à une fonction.", 9321], ["Arguments nommés", "02:39:24", "Rends les appels de fonction plus clairs.", 9564], ["Retour de fonction", "02:44:45", "Récupère une valeur produite par une fonction.", 9885], ["Fonction réutilisable", "02:48:55", "Améliore l’organisation de ton code.", 10135], ["Exceptions", "02:53:42", "Gère les erreurs sans interrompre l’application.", 10422], ["Commentaires", "02:59:14", "Documente ce qui doit l’être.", 10754], ["Classes", "03:01:46", "Découvre la programmation orientée objet.", 10906], ["Constructeurs", "03:07:46", "Initialise proprement tes objets.", 11266], ["Héritage", "03:14:41", "Réutilise le comportement d’une classe.", 11681], ["Modules", "03:19:33", "Sépare ton application en fichiers utiles.", 11973], ["Packages", "03:30:12", "Organise et importe des modules.", 12612], ["Valeurs aléatoires", "03:36:22", "Génère des valeurs avec le module random.", 12982], ["Répertoires", "03:44:37", "Travaille avec les chemins et dossiers.", 13487], ["PyPI et pip", "03:50:47", "Installe des bibliothèques tierces.", 13847], ["Projet 1 : automatisation", "03:55:34", "Automatise une tâche avec Python.", 14134], ["Projet 2 : machine learning", "04:10:22", "Découvre un exemple d’apprentissage automatique.", 15022], ["Projet 3 : Django", "04:58:37", "Découvre comment créer un site web avec Django.", 17917]],
      quiz: { q: "Quel type Python convient le mieux pour associer un nom de dépense à son montant ?", options: ["Un dictionnaire", "Une chaîne seule", "Un booléen"], answer: 0, success: "Correct. Un dictionnaire associe des clés, comme des catégories, à des valeurs." },
      exercise: { title: "Brief : analyseur de dépenses en ligne de commande", brief: "Écris un programme Python qui enregistre des dépenses puis affiche un bilan simple par catégorie.", deliverable: "Un fichier expenses.py et un exemple de fichier de données à exécuter dans le terminal.", requirements: ["Crée une fonction qui vérifie et ajoute une dépense avec catégorie et montant.", "Refuse proprement un montant invalide sans arrêter le programme.", "Calcule le total et la catégorie la plus dépensière à partir d’une liste ou d’un fichier JSON.", "Ajoute au moins trois tests manuels documentés dans un commentaire ou un README."] }
    }
  };

  const data = courseData[course];
  if (!data) return;
  document.title = `${data.color} — TechNova Academy`;
  const read = () => { try { return JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { return {}; } };
  const save = (all) => localStorage.setItem(storageKey, JSON.stringify(all));
  const readChallenges = () => { try { return JSON.parse(localStorage.getItem(challengeStorageKey)) || {}; } catch { return {}; } };
  const completed = () => read()[course] || [];
  const challengeDone = () => Boolean(readChallenges()[course]);
  let activeLesson = 0;

  const set = (selector, content) => { const node = document.querySelector(selector); if (node) node.textContent = content; };
  set("#course-kicker", data.label); set("#course-title", data.title); set("#course-description", data.description);
  set("#course-lessons", data.lessonsTotal); set("#course-duration", data.duration); set("#lesson-count", data.playlistCount ? `${data.playlistCount} vidéos` : `${data.lessons.length} leçons`);
  set("#quiz-question", data.quiz.q);
  const provider = document.querySelector(".course-stats span:last-child"); if (provider) provider.textContent = `Vidéos ${data.provider}`;

  const title = document.querySelector("#lesson-title"); const summary = document.querySelector("#lesson-summary"); const video = document.querySelector("#course-video");
  const sourceLink = document.querySelector("#source-link"); const completeButton = document.querySelector("#complete-lesson");
  sourceLink.hidden = true;
  sourceLink.removeAttribute("href");
  video.title = `Vidéo de cours ${data.provider}`;

  const updateProgress = () => {
    const done = completed(); const completedCount = done.length + (challengeDone() ? 1 : 0); const totalSteps = data.lessons.length + 1;
    const pct = Math.round((completedCount / totalSteps) * 100);
    set("#course-progress-value", `${pct}%`); set("#course-progress-detail", `${done.length} leçon${done.length > 1 ? "s" : ""} terminée${done.length > 1 ? "s" : ""} · défi final ${challengeDone() ? "validé" : "à faire"}`);
    const bar = document.querySelector("#course-progress-bar"); if (bar) bar.style.width = `${pct}%`;
    completeButton.innerHTML = done.includes(activeLesson) ? "Leçon terminée <span>✓</span>" : "Marquer comme terminée <span>✓</span>";
    document.querySelectorAll(".lesson-item").forEach((item, index) => item.classList.toggle("done", done.includes(index)));
  };
  const changeLesson = (index) => {
    activeLesson = index; const lesson = data.lessons[index]; title.textContent = lesson[0]; summary.textContent = lesson[2];
    const playerUrl = new URL(data.playlistId ? "https://www.youtube-nocookie.com/embed/videoseries" : `https://www.youtube-nocookie.com/embed/${data.video}`);
    playerUrl.searchParams.set("rel", "0");
    playerUrl.searchParams.set("cc_lang_pref", "fr");
    playerUrl.searchParams.set("modestbranding", "1");
    if (data.playlistId) playerUrl.searchParams.set("list", data.playlistId);
    if (!data.playlistId && Number.isInteger(lesson[3])) playerUrl.searchParams.set("start", String(lesson[3]));
    video.src = playerUrl.href;
    document.querySelectorAll(".lesson-item").forEach((item, itemIndex) => item.classList.toggle("active", itemIndex === index)); updateProgress();
  };
  const list = document.querySelector("#lesson-list-items");
  data.lessons.forEach((lesson, index) => {
    const button = document.createElement("button"); button.type = "button"; button.className = "lesson-item";
    button.innerHTML = `<span class="check">✓</span><span>${lesson[0]}</span><span class="duration">${lesson[1]}</span>`;
    button.addEventListener("click", () => changeLesson(index)); list.appendChild(button);
  });
  completeButton.addEventListener("click", () => {
    const all = read(); const done = new Set(all[course] || []); done.add(activeLesson); all[course] = [...done]; save(all); updateProgress();
  });

  const exerciseSection = document.createElement("section"); exerciseSection.className = "course-challenge section-shell";
  exerciseSection.innerHTML = `<div class="challenge-intro"><p class="eyebrow">Défi final du cours</p><h2>${data.exercise.title}</h2><p>${data.exercise.brief}</p><p class="challenge-deliverable"><strong>Livrable attendu :</strong> ${data.exercise.deliverable}</p></div><div class="challenge-checklist"><p class="challenge-label">Critères de réussite</p>${data.exercise.requirements.map((requirement, index) => `<label><input type="checkbox" data-challenge-item="${index}" ${challengeDone() ? "checked disabled" : ""} /><span>${requirement}</span></label>`).join("")}<button type="button" class="button button-primary" id="complete-course-challenge" ${challengeDone() ? "disabled" : "disabled"}>${challengeDone() ? "Défi validé ✓" : "Valider mon exercice"}</button><p class="challenge-feedback" id="course-challenge-feedback">${challengeDone() ? "Bravo : le défi final compte dans ta progression." : "Coche chaque critère après avoir vérifié ton travail."}</p></div>`;
  document.querySelector(".next-step").insertAdjacentElement("beforebegin", exerciseSection);
  const challengeButton = document.querySelector("#complete-course-challenge");
  const challengeItems = [...document.querySelectorAll("[data-challenge-item]")];
  const refreshChallengeButton = () => { if (!challengeDone()) challengeButton.disabled = !challengeItems.every((item) => item.checked); };
  challengeItems.forEach((item) => item.addEventListener("change", refreshChallengeButton));
  challengeButton.addEventListener("click", () => {
    if (!challengeItems.every((item) => item.checked) || challengeDone()) return;
    const all = readChallenges(); all[course] = true; localStorage.setItem(challengeStorageKey, JSON.stringify(all));
    challengeButton.textContent = "Défi validé ✓"; challengeButton.disabled = true; challengeItems.forEach((item) => { item.disabled = true; });
    set("#course-challenge-feedback", "Bravo : le défi final compte dans ta progression."); updateProgress();
  });

  changeLesson(0);
  const options = document.querySelector("#quiz-options"); const result = document.querySelector("#quiz-result");
  data.quiz.options.forEach((option, index) => {
    const button = document.createElement("button"); button.type = "button"; button.className = "quiz-option"; button.textContent = option;
    button.addEventListener("click", () => { options.querySelectorAll("button").forEach((item) => { item.disabled = true; item.classList.remove("correct", "wrong"); }); const ok = index === data.quiz.answer; button.classList.add(ok ? "correct" : "wrong"); if (!ok) options.children[data.quiz.answer].classList.add("correct"); result.textContent = ok ? data.quiz.success : `Pas tout à fait. ${data.quiz.success}`; }); options.appendChild(button);
  });
  const next = data.next; const nextTitle = document.querySelector("#next-course-title"); const nextText = document.querySelector("#next-course-text"); const nextLink = document.querySelector("#next-course-link");
  if (next === "exercises") { nextTitle.textContent = "Mets toutes tes compétences en pratique."; nextText.textContent = "Choisis maintenant un défi complet dans la bibliothèque d’exercices."; nextLink.href = "exercices.html"; nextLink.innerHTML = "Voir les défis <span>→</span>"; }
  else { const nextData = courseData[next]; nextTitle.textContent = `Prochaine étape : ${nextData.title}.`; nextText.textContent = `Continue ton parcours avec ${nextData.color}, l’étape qui vient compléter tes bases actuelles.`; nextLink.href = `${next}.html`; nextLink.innerHTML = `Continuer avec ${nextData.color} <span>→</span>`; }
})();
