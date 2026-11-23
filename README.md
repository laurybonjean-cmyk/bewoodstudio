# Bewood studio — site vitrine

Site statique (HTML / CSS / JavaScript natif, sans dépendance) de **Bewood studio**, atelier de découpe et gravure laser à Lille.
Prêt à être publié gratuitement avec **GitHub Pages**.

## Structure

```
index.html              Accueil
services.html           Services, matériaux, secteurs
realisations.html       Portfolio filtrable + fiche projet
a-propos.html           Histoire, valeurs, approche, chiffres
blog.html               Blog (en attente d'articles)
contact.html            Coordonnées + formulaire de devis + carte
mentions-legales.html   À compléter (zones surlignées)
confidentialite.html    À compléter (zones surlignées)
404.html                Page d'erreur
assets/css/style.css    Styles (couleurs et polices en haut du fichier)
assets/js/main.js       Menu mobile, animations, filtres, formulaire
assets/img/             Logo, favicon, photos
```

## 1. Récupérer les photos (une seule fois)

Les photos viennent de l'ancien site Wix. Tant qu'elles ne sont pas dans `assets/img/`, le site les affiche depuis Wix automatiquement, mais elles disparaîtront si vous fermez le compte Wix. Pour les copier dans le dépôt :

- **Mac / Linux** : `bash telecharger-images.sh`
- **Windows** : clic droit sur `telecharger-images.ps1` → *Exécuter avec PowerShell*

Puis ajoutez-les au dépôt (`git add assets/img` ou glisser-déposer sur GitHub).
Pour changer une photo : remplacez le fichier du même nom dans `assets/img/` (format paysage pour `hero.jpg`, portrait 4:5 pour les projets).

## 2. Publier sur GitHub Pages

1. Créez un dépôt sur github.com (ex. `bewood-studio`), public.
2. **Add file → Upload files** : glissez **le contenu** de ce dossier (pas le dossier lui-même), puis *Commit changes*.
3. **Settings → Pages** → *Source : Deploy from a branch* → branche `main`, dossier `/ (root)` → *Save*.
4. Après 1 à 2 minutes, le site est en ligne sur `https://VOTRE-PSEUDO.github.io/bewood-studio/`.

## 3. Brancher le nom de domaine bewoodstudio.com

1. Dans **Settings → Pages → Custom domain**, saisissez `www.bewoodstudio.com` puis *Save* (GitHub crée un fichier `CNAME`).
2. Chez votre registraire de domaine (ou dans Wix → Domaines si le domaine a été acheté chez Wix), modifiez les DNS :
   - `CNAME` : `www` → `VOTRE-PSEUDO.github.io`
   - `A` (domaine nu `@`) : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Une fois le domaine validé, cochez **Enforce HTTPS**.
4. Déconnectez le domaine du site Wix pour éviter les conflits.

## 4. Activer le formulaire de contact

Le formulaire utilise [FormSubmit](https://formsubmit.co) (gratuit, sans compte).
À la **première** demande envoyée depuis le site en ligne, FormSubmit envoie un e-mail d'activation à l'adresse de réception : cliquez sur le lien pour activer. Les demandes suivantes arriveront directement dans la boîte mail.

Pour changer l'adresse de réception, remplacez `contact@laseratelier.fr` dans `contact.html` (attributs `action`, `data-endpoint`, `data-email`).

## Modifier les contenus

- **Coordonnées** : e-mail et téléphone apparaissent dans le pied de page de chaque page et dans `contact.html` — faites un *Rechercher / Remplacer* sur tout le dossier.
- **Couleurs / polices** : variables en haut de `assets/css/style.css`.
- **Ajouter un projet** : dans `realisations.html`, dupliquez un bloc `<button class="project" …>` et adaptez les attributs `data-*`, l'image et les textes. `data-tags` contrôle les filtres.
- **Avis clients** : un modèle commenté est prêt dans `index.html`, à utiliser uniquement avec de vrais témoignages.
