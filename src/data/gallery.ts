// Photos de la galerie sur la page d'accueil. La première est la grande.
// position : partie de la photo à garder (0% = haut, 100% = bas)
// halo : lueur douce derrière la photo, pour les photos de nuit
//        true = couleurs de la photo, ou une couleur précise pour un petit halo
import type { ImageMetadata } from 'astro';
import antenne from '../assets/galerie/antenne.jpg';
import bouquetin from '../assets/galerie/bouquetin.jpg';
import cascade from '../assets/galerie/cascade.jpg';
import lune from '../assets/galerie/lune.jpg';
import palmier from '../assets/galerie/palmier.jpg';

interface Photo {
  src: ImageMetadata;
  alt: string;
  position: string;
  halo?: true | string;
}

export const photos: Photo[] = [
  { src: antenne, alt: 'Antenne parabolique sous la Voie lactée', position: '85%', halo: true },
  { src: lune, alt: 'Croissant de lune dans un ciel noir', position: '24%', halo: '#b9a9a8' },
  { src: cascade, alt: 'Grande cascade entre forêt et rochers', position: '40%' },
  { src: bouquetin, alt: "Portrait d'un bouquetin", position: '65%' },
  { src: palmier, alt: 'Palmiers sous un ciel étoilé violet', position: '10%', halo: true },
];
