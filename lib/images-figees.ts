// Images du rendu validé, figées à la bascule de Vercel vers Cloudflare (8 décembre 2026).
// Ce sont les variantes WebP que l'optimiseur d'images de Vercel servait : mêmes octets, mêmes dimensions,
// même choix selon l'écran (srcset). Sans optimiseur d'images, servir les originaux du CDN changeait
// légèrement le rendu (proportions arrondies autrement : page décalée d'un pixel sur ordinateur).
// Rangées dans public/images, cache d'un an (public/_headers) : jamais un nouveau contenu sous un nom
// déjà publié. Pour changer une de ces images, publier un nouveau nom.

const variantes = (base: string, largeurs: number[]) =>
  largeurs.map((largeur) => `${base}-${largeur}.webp ${largeur}w`);

// Fond de l'accueil : 40 Ko sur téléphone au lieu des 475 Ko de l'original.
export const FOND_ACCUEIL = {
  src: '/images/accueil/pastel-leaves-hero.webp',
  srcSet: [
    ...variantes('/images/accueil/pastel-leaves-hero', [640, 750, 828, 1080, 1200]),
    '/images/accueil/pastel-leaves-hero.webp 1920w',
  ].join(', '),
  sizes: '100vw',
};

// Photo d'Eva (accueil), affichée sur 600 px de large au plus.
export const PHOTO_EVA = {
  src: '/images/accueil/photo-eva-1-1200.webp',
  srcSet: '/images/accueil/photo-eva-1-640.webp 1x, /images/accueil/photo-eva-1-1200.webp 2x',
};

// Logos (en-tête et pied de page), affichés sur 240 px de large au plus.
const logo = (nom: string) => ({
  src: `/images/logo/${nom}-640.webp`,
  srcSet: `/images/logo/${nom}-256.webp 1x, /images/logo/${nom}-640.webp 2x`,
});
export const LOGO_COULEUR = logo('logo-cigale');
export const LOGO_BLANC = logo('logo-ciagale-blanc');
