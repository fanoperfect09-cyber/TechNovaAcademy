# TechNova Academy

Site de formation front-end, en français et en anglais. Ouvre `index.html` avec Live Server pour visualiser les pages statiques.

## Évolutions incluses

- toutes les mentions et tous les parcours de l’ancienne fonctionnalité ont été retirés ;
- les exercices conduisent désormais à un portfolio partageable ;
- un décor vectoriel de code, de circuits et de grille est intégré à l’accueil ;
- l’offre Premium ne promet que des avantages concrets : sans publicité, corrections détaillées et ressources de projet ;
- le parcours Premium passe par Stripe Checkout et active les ressources uniquement après vérification côté serveur ;
- une page de récompenses Premium fournit une check-list portfolio, une grille de relecture et une check-list de mise en ligne.
- les playlists intégrales de Grafikart sont intégrées dans les pages SQL (32 vidéos) et PHP (68 vidéos) ;
- la playlist UI/UX Design de DesignWithArash (@DesignWithArash), avec ses 117 vidéos, est intégrée dans le lecteur du site ;
- le parcours Python utilise le cours complet de 6 h 14 de Programming with Mosh, découpé en 47 chapitres cliquables dans le lecteur ;
- chaque parcours contient maintenant un exercice final concret avec livrable et critères de réussite à vérifier.

## Paiement Premium avec Stripe

Le bouton Premium ne débloque rien à lui seul. Il appelle `api/create-checkout-session.js`, qui crée une session Stripe Checkout. Au retour de Stripe, `premium-success.html` demande à `api/verify-checkout-session.js` de confirmer que la session et l’abonnement sont actifs avant d’activer les avantages dans le navigateur.

Les fonctions `api/` sont prêtes pour un déploiement Vercel. Avant de mettre le site en ligne :

1. Créer dans Stripe un produit Premium mensuel à 4,99 € et récupérer son identifiant `price_…`.
2. Déployer le dossier sur Vercel, puis définir les variables listées dans `.env.example` dans les réglages du projet. Ne jamais placer la clé secrète Stripe ni `PREMIUM_COOKIE_SECRET` dans le navigateur ou dans un fichier versionné.
3. Installer les dépendances avec `npm install` pour le développement ou le déploiement.
4. Tester avec une carte Stripe de test, puis avec une vraie configuration en production.

Après la confirmation Stripe, l’API émet un cookie signé, `HttpOnly`, `SameSite=Lax` (et `Secure` en production). Les ressources Premium sont servies par une API qui vérifie encore l’abonnement Stripe ; modifier le stockage local ne donne donc plus accès à leur contenu.

## Sécurité appliquée

- Politique CSP, protection anti-cadrage, protection MIME, permissions navigateur minimales et politique de référent stricte via `vercel.json`.
- Création de paiement réservée à l’origine configurée dans `SITE_URL` : le serveur ne fait plus confiance à l’en-tête `Origin` pour choisir les URLs Stripe.
- Vérification que la session Stripe est bien un abonnement actif pour le prix Premium configuré avant toute activation.
- Cookie Premium signé et inaccessible au JavaScript ; les ressources Premium ne sont plus embarquées dans le HTML public.
- Fichiers `.env` et secrets locaux exclus par `.gitignore`.

Pour une synchronisation robuste entre appareils, une gestion de compte, les résiliations asynchrones et un historique durable, ajouter ensuite une authentification, une base de données et un webhook Stripe signé avant le lancement public.

## Contenus externes

Les vidéos restent des intégrations YouTube sans cookie, lues à l’intérieur des pages TechNova ; elles ne sont ni téléchargées ni réhébergées. Elles ne doivent pas être enfermées derrière un paywall sans accord explicite de leurs auteurs.
