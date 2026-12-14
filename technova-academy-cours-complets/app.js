(() => {
  const storageKey = "technova-progress-v1";
  const premiumStorageKey = "technova-premium-v1";
  const courses = { html: 7, css: 7, javascript: 7, uiux: 2, sql: 2, php: 2, python: 48 };

  document.title = document.title.replace("CodePath", "TechNova");
  document.querySelectorAll(".brand").forEach((brand) => {
    const logo = document.createElement("img");
    logo.className = "brand-logo";
    logo.src = "assets/technova-mark.svg";
    logo.alt = "";
    const name = document.createElement("span");
    name.textContent = "TechNova";
    const academy = document.createElement("span");
    academy.textContent = "Academy";
    brand.replaceChildren(logo, name, academy);
    brand.setAttribute("aria-label", "TechNova Academy");
  });
  document.querySelectorAll(".site-footer div").forEach((links) => {
    const contact = document.createElement("a");
    contact.href = "mailto:technovaacademy00007@gmail.com";
    contact.textContent = "Contact";
    links.append(contact);
  });

  const getProgress = () => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { return {}; }
  };
  const getCourseChallenges = () => {
    try { return JSON.parse(localStorage.getItem("technova-course-challenges-v1")) || {}; } catch { return {}; }
  };
  const hasPremium = () => {
    try { return JSON.parse(localStorage.getItem(premiumStorageKey))?.active === true; } catch { return false; }
  };
  const setPremium = () => {
    localStorage.setItem(premiumStorageKey, JSON.stringify({ active: true, verifiedAt: new Date().toISOString() }));
  };
  const updatePremiumUI = () => {
    const active = hasPremium();
    document.body.classList.toggle("premium-active", active);
    const status = document.querySelector("#premium-status");
    if (status) status.textContent = active
      ? "Premium est actif : tes ressources et tes corrections détaillées sont maintenant disponibles."
      : "Finalise ton paiement sécurisé pour activer tous les avantages Premium.";
    document.querySelectorAll("[data-premium]").forEach((button) => {
      if (active) {
        button.textContent = "Premium est actif ✓";
        button.disabled = true;
        button.setAttribute("aria-disabled", "true");
      }
    });
  };

  const progress = getProgress();
  const challenges = getCourseChallenges();
  const percentage = (course) => Math.round((((progress[course]?.length || 0) + (challenges[course] ? 1 : 0)) / courses[course]) * 100);
  document.querySelectorAll("[data-course-progress]").forEach((item) => {
    item.style.width = `${percentage(item.dataset.courseProgress)}%`;
  });
  const total = Math.round(Object.keys(courses).reduce((sum, course) => sum + percentage(course), 0) / Object.keys(courses).length);
  const homeLabel = document.querySelector("#home-progress-label");
  const homeBar = document.querySelector("#home-progress-bar");
  if (homeLabel) homeLabel.textContent = `${total}%`;
  if (homeBar) homeBar.style.width = `${total}%`;

  const menuButton = document.querySelector(".menu-button");
  const mainNav = document.querySelector(".main-nav");
  if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll("[data-premium]").forEach((button) => button.addEventListener("click", async () => {
    if (hasPremium()) return;
    const initialLabel = button.textContent;
    button.disabled = true;
    button.textContent = "Ouverture du paiement sécurisé…";
    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      const data = await response.json();
      if (!response.ok || !data.url) throw new Error(data.error || "checkout_unavailable");
      const checkoutUrl = new URL(data.url);
      if (checkoutUrl.protocol !== "https:" || checkoutUrl.hostname !== "checkout.stripe.com") throw new Error("invalid_checkout_url");
      window.location.assign(checkoutUrl.href);
    } catch (error) {
      button.disabled = false;
      button.innerHTML = initialLabel;
      const status = document.querySelector("#premium-status");
      if (status) status.textContent = "Le paiement sécurisé n’est pas encore disponible. Vérifie la configuration Stripe côté serveur.";
    }
  }));

  const successStatus = document.querySelector("#premium-success-status");
  if (successStatus) {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    if (!sessionId) {
      successStatus.textContent = "Nous n’avons pas trouvé de confirmation de paiement. Retourne à Premium pour réessayer.";
    } else {
      fetch(`/api/verify-checkout-session?session_id=${encodeURIComponent(sessionId)}`, { cache: "no-store" })
        .then(async (response) => ({ response, data: await response.json() }))
        .then(({ response, data }) => {
          if (!response.ok || !data.active) throw new Error(data.error || "payment_not_verified");
          setPremium();
          updatePremiumUI();
          successStatus.textContent = "Paiement confirmé. Tes avantages Premium sont maintenant actifs.";
          const rewardsLink = document.querySelector("#premium-rewards-link");
          if (rewardsLink) rewardsLink.hidden = false;
          window.history.replaceState({}, document.title, window.location.pathname);
        })
        .catch(() => {
          successStatus.textContent = "Le paiement n’a pas encore pu être confirmé. Si tu viens de payer, attends quelques secondes puis actualise cette page.";
        });
    }
  }

  const resourceContainer = document.querySelector("#premium-resources-content");
  const resourceLock = document.querySelector("#premium-resources-lock");
  if (resourceContainer && resourceLock) {
    fetch("/api/premium-resources", { cache: "no-store", credentials: "same-origin" })
      .then(async (response) => ({ response, data: await response.json() }))
      .then(({ response, data }) => {
        if (!response.ok || !Array.isArray(data.resources)) throw new Error("premium_access_required");

        const heading = document.createElement("div");
        heading.className = "resources-heading";
        const eyebrow = document.createElement("p");
        eyebrow.className = "eyebrow";
        eyebrow.textContent = "Premium actif";
        const title = document.createElement("h1");
        title.textContent = "Prêt à construire ton prochain projet.";
        const intro = document.createElement("p");
        intro.textContent = "Utilise ces repères pour terminer ton portfolio et améliorer tes exercices.";
        heading.append(eyebrow, title, intro);

        const grid = document.createElement("div");
        grid.className = "resources-grid";
        data.resources.forEach((resource) => {
          const card = document.createElement("article");
          card.className = "resource-card";
          const number = document.createElement("span");
          number.textContent = resource.number;
          const resourceTitle = document.createElement("h2");
          resourceTitle.textContent = resource.title;
          const list = document.createElement("ul");
          resource.items.forEach((item) => {
            const listItem = document.createElement("li");
            listItem.textContent = item;
            list.append(listItem);
          });
          card.append(number, resourceTitle, list);
          grid.append(card);
        });

        resourceContainer.replaceChildren(heading, grid);
        resourceContainer.hidden = false;
        resourceLock.hidden = true;
      })
      .catch(() => {
        resourceContainer.replaceChildren();
        resourceContainer.hidden = true;
        resourceLock.hidden = false;
      });
  }

  updatePremiumUI();
  window.addEventListener("load", () => {
    if (window.__technovaLanguageLoaded) return;
    const script = document.createElement("script");
    script.src = "language.js";
    document.head.append(script);
  });
})();
