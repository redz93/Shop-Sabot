# Thème Shopify MAISON SABOT

Thème Shopify (Online Store 2.0, Liquid) pour une boutique de sabots femme : accueil, fiche produit avec sélecteurs de coloris et de tailles, collection, panier latéral, pages FAQ et contact, SEO de base. Tout se personnalise depuis l’éditeur de thème.

> Ce thème n’a pas pu être testé sur une vraie boutique au moment de sa création. Après la première connexion, parcourez chaque page et lancez `shopify theme check` (voir plus bas) pour repérer d’éventuels ajustements.

## Contenu du dépôt

    assets/       styles, scripts, photos de démonstration
    config/       réglages du thème (couleurs, marque, seuil de livraison offerte)
    layout/       gabarit principal
    locales/      textes de l’interface
    sections/     sections (hero, produit, panier, pied de page...)
    snippets/     petits blocs réutilisés
    templates/    modèles de pages
    setup/        fichier CSV pour créer le produit (non utilisé par le thème)

Les fichiers du thème sont à la **racine** du dépôt, ce que Shopify attend pour la connexion GitHub.

## 1. Mettre le thème sur GitHub

1. Créez un dépôt GitHub (privé ou public), sans fichier initial.
2. Dans le dossier du thème :

       git init
       git add .
       git commit -m "Thème MAISON SABOT"
       git branch -M main
       git remote add origin https://github.com/VOTRE-COMPTE/VOTRE-DEPOT.git
       git push -u origin main

## 2. Connecter la branche `main` depuis Shopify Admin

1. Shopify Admin > **Boutique en ligne** > **Thèmes**.
2. **Ajouter un thème** > **Se connecter à partir de GitHub**.
3. Connectez votre compte GitHub et autorisez l’application Shopify sur le dépôt voulu.
4. Choisissez le **dépôt**, puis la branche **`main`**.
5. Validez. Le thème apparaît dans votre bibliothèque de thèmes, relié à `main`.
6. Cliquez sur **Personnaliser** pour le configurer, puis **Publier** quand tout est prêt.

Ensuite, chaque `git push` sur `main` met le thème à jour dans Shopify. Les modifications faites dans l’éditeur de thème sont aussi enregistrées sur la branche connectée : faites un `git pull` avant de retravailler en local pour éviter les conflits.

## 3. Mettre la boutique en place

**Produit**
1. Produits > Importer, et choisissez `setup/produit-sabot-elegance.csv`. Il crée « Le Sabot Élégance » avec l’option **Couleur** (Noir, Sable) et l’option **Taille** (36 à 41), à 59 € par défaut.
2. Les noms d’options `Couleur` et `Taille` sont importants : la section « Coloris » de l’accueil cherche l’option `Couleur`.
3. Ajoutez vos photos au produit et associez une photo à chaque variante de couleur : la galerie bascule alors toute seule quand la cliente change de coloris. Remplissez le texte alternatif de chaque image (SEO).
4. Corrigez le prix, les tailles réelles et les stocks selon votre fournisseur. N’utilisez « Prix avant réduction » que pour une vraie promotion : c’est lui qui affiche le prix barré.

**Menus** (Contenu > Menus)
- `main-menu` : Accueil, Collection (lien vers votre collection), À propos, FAQ.
- `footer` : Livraison, Contact...

**Pages** (Boutique en ligne > Pages)
- « À propos » (modèle `page`), « Livraison » (modèle `page`).
- « FAQ » avec le modèle de thème **page.faq**.
- « Contact » avec le modèle de thème **page.contact**.

**Pages légales** : Paramètres > **Politiques**. Shopify propose des modèles à compléter pour les mentions légales, la politique de confidentialité, les CGV, la livraison et les retours. Elles apparaissent automatiquement dans la colonne « Légal » du pied de page.

**Livraison offerte** : le réglage du thème (Paramètres du thème > Marque) n’affecte que la barre de progression. Créez la vraie règle dans Paramètres > **Expédition et livraison** (tarif gratuit à partir de 50 €).

**Paiement et e-mails** : Paramètres > Paiements (activez Shopify Payments ou un autre moyen), et Paramètres > **Notifications** pour personnaliser les e-mails de confirmation et de suivi.

**Dropshipping AliExpress** : installez une application compatible depuis l’App Store Shopify (par exemple DSers) pour importer le produit, synchroniser les stocks et transmettre les commandes. Vérifiez le prix, les tailles, la matière et les délais directement sur la fiche fournisseur avant de publier.

**Avis clients** : la section « Avis clients » affiche un texte d’attente. Installez une application d’avis (Judge.me, par exemple) et ajoutez son bloc dans cette section. N’affichez que de vrais avis.

## 4. Personnalisation et SEO

- **Couleurs, nom de marque, Instagram, image de partage** : éditeur de thème > Paramètres du thème.
- **Textes et photos** : chaque section de l’accueil se modifie dans l’éditeur (hero, produit mis en avant, avantages, lifestyle, coloris, avis, newsletter).
- **Titre et méta-description de l’accueil** : Boutique en ligne > Préférences. Exemple :
  - Titre : `Sabots femme tendance, confort et style | VotreMarque`
  - Description : `Découvrez nos sabots femme tendance à plateforme et double boucle, en noir et sable. Un style intemporel pour le quotidien. Livraison offerte dès 50 €.`
- Les titres et descriptions des produits, collections et pages se règlent dans « Référencement dans les moteurs de recherche » de chaque fiche.
- Le thème ajoute les balises Open Graph, l’URL canonique et les données structurées produit.

## 5. Développement en local (facultatif)

    npm install -g @shopify/cli
    shopify theme dev --store votre-boutique.myshopify.com
    shopify theme check

## Dépannage

- **Le menu est vide** : le menu `main-menu` n’existe pas ou est vide. Le thème affiche alors des liens de secours (`/pages/a-propos`, `/pages/faq`), mais créez les pages correspondantes.
- **Le bloc « Coloris » est vide** : l’option du produit doit s’appeler exactement `Couleur` (ou `Color`).
- **GitHub n’apparaît pas dans la liste des dépôts** : vérifiez que l’application Shopify a bien accès au dépôt dans les paramètres GitHub (Applications > Shopify > Configure).
- **Le thème n’est pas détecté** : les dossiers `layout`, `templates`, `sections`... doivent être à la racine de la branche `main`, pas dans un sous-dossier.
