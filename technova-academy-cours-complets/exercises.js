(() => {
  const challenges = {
    html: {
      language: "Défi HTML · 45 min", title: "Page de profil accessible", intro: "Construis une page de profil qui reste logique, lisible et navigable sans style. Vérifie-la avec l’inspecteur d’accessibilité de ton navigateur.",
      deliverable: "Un index.html avec une navigation interne, trois sections et une image correctement décrite.", criteria: ["Un seul h1 et une hiérarchie de titres cohérente", "Balises sémantiques utilisées au bon endroit", "Navigation par ancres fonctionnelle au clavier", "Texte alternatif informatif, jamais décoratif par défaut"],
      code: "<main>\n  <h1>Prénom Nom — Développeuse</h1>\n  <nav aria-label=\"Sommaire\">\n    <a href=\"#projets\">Mes projets</a>\n  </nav>\n  <section id=\"projets\">\n    <h2>Mes projets</h2>\n  </section>\n</main>"
    },
    css: {
      language: "Défi CSS · 60 min", title: "Carte produit réellement responsive", intro: "Crée la page d’un clavier mécanique. Le rendu doit fonctionner à 320 px, 768 px et 1440 px sans contenu coupé ni défilement horizontal.",
      deliverable: "Une page HTML/CSS et trois captures aux largeurs demandées.", criteria: ["La mise en page utilise Grid ou Flexbox", "La carte passe sur une colonne sous 600 px", "Le bouton possède un état :hover et :focus-visible", "Le texte respecte un contraste lisible"],
      code: ".product {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(16rem, .8fr);\n  gap: clamp(1rem, 4vw, 3rem);\n}\n\n@media (max-width: 600px) {\n  /* une colonne ici */\n}"
    },
    javascript: {
      language: "Défi JavaScript · 90 min", title: "Gestionnaire de tâches persistant", intro: "Réalise une application de tâches sans rechargement de page. Elle doit pouvoir ajouter, terminer, filtrer et retrouver les données sauvegardées.",
      deliverable: "Une page HTML/CSS/JS avec une démonstration de données conservées après actualisation.", criteria: ["Une tâche vide est refusée avec un message clair", "Les tâches actives et terminées peuvent être filtrées", "L’état est enregistré dans localStorage", "La liste vide possède un état explicite"],
      code: "const state = JSON.parse(localStorage.getItem('tasks') || '[]');\n\nfunction save() {\n  localStorage.setItem('tasks', JSON.stringify(state));\n}\n\nfunction addTask(label) {\n  if (!label.trim()) return;\n  state.push({ id: crypto.randomUUID(), label, done: false });\n  save();\n}"
    },
    uiux: {
      language: "Défi UI/UX · 90 min", title: "Flux d’inscription sans friction", intro: "Conçois trois écrans pour inscrire un nouvel élève. Pars d’une hypothèse et teste ton prototype avec une personne avant de conclure.",
      deliverable: "Un parcours utilisateur, trois wireframes et un prototype cliquable dans Figma ou un outil équivalent.", criteria: ["Une hypothèse utilisateur et trois questions de recherche", "États de chargement et d’erreur prévus", "L’information n’est pas communiquée uniquement par la couleur", "Trois retours de test sont notés puis priorisés"],
      code: "Hypothèse : un nouvel élève veut choisir un cours sans créer un compte trop tôt.\n\nÉcrans à concevoir :\n1. Accueil et proposition de valeur\n2. Création de compte\n3. Première recommandation de cours"
    },
    python: {
      language: "Défi Python · 90 min", title: "Analyseur de dépenses", intro: "Écris un script de ligne de commande qui enregistre des dépenses, gère les erreurs et affiche un bilan par catégorie.",
      deliverable: "Un fichier expenses.py, un petit jeu de données et trois cas de test documentés.", criteria: ["Montant invalide traité sans arrêter le programme", "Dépenses regroupées avec un dictionnaire", "Total et catégorie la plus dépensière affichés", "Fonctions courtes et noms de variables explicites"],
      code: "def add_expense(expenses, category, amount):\n    if amount <= 0:\n        raise ValueError('Le montant doit être positif')\n    expenses.append({'category': category, 'amount': amount})\n\nexpenses = []\nadd_expense(expenses, 'transport', 12.50)"
    }
  };
  const dialog = document.querySelector("#exercise-dialog"); let active = "";
  document.querySelectorAll("[data-exercise]").forEach((button) => button.addEventListener("click", () => {
    active = button.dataset.exercise; const challenge = challenges[active];
    document.querySelector("#dialog-language").textContent = challenge.language; document.querySelector("#dialog-title").textContent = challenge.title;
    document.querySelector("#dialog-intro").textContent = challenge.intro; document.querySelector("#dialog-deliverable").textContent = `Livrable : ${challenge.deliverable}`;
    document.querySelector("#dialog-criteria").innerHTML = challenge.criteria.map((criterion) => `<li>${criterion}</li>`).join(""); document.querySelector("#dialog-code").textContent = challenge.code;
    dialog.showModal();
  }));
  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  document.querySelector("#finish-exercise").addEventListener("click", () => {
    const done = JSON.parse(localStorage.getItem("technova-exercises-v1") || "[]"); if (!done.includes(active)) done.push(active); localStorage.setItem("technova-exercises-v1", JSON.stringify(done));
    dialog.close(); const button = document.querySelector(`[data-exercise="${active}"]`); button.textContent = "Défi terminé ✓"; button.disabled = true;
  });
})();
