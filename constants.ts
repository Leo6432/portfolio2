
import { Video, Review } from './types';

// INSTRUCTIONS POUR L'UTILISATEUR :
// Pour ajouter vos vidéos, modifiez simplement cette liste.
// 1. Copiez un des blocs `{...}` existants.
// 2. Collez-le à la suite dans la liste.
// 3. Changez l' `id` pour un nouveau numéro unique.
// 4. Mettez le titre de votre vidéo dans `title`.
// 5. Remplacez `youtubeId` par l'identifiant de votre vidéo YouTube.
//    - L'identifiant est la partie de l'URL après "v=". Par exemple, pour "https://www.youtube.com/watch?v=dQw4w9WgXcQ", l'ID est "dQw4w9WgXcQ".
// 6. Si vous n'avez pas encore de vidéo, laissez `youtubeId: null`. Un point d'interrogation s'affichera.

export const VIDEOS: Video[] = [
  {
    id: 1,
    title: "Vidéo de Présentation",
    youtubeId: "QVjyVQbcn-4", // Vidéo de présentation principale
  },
  {
    id: 2,
    title: "Projet à venir",
    youtubeId: null,
  },
  {
    id: 3,
    title: "Projet à venir",
    youtubeId: null,
  },
  {
    id: 4,
    title: "Projet à venir",
    youtubeId: null,
  },
  {
    id: 5,
    title: "Projet à venir",
    youtubeId: null,
  },
  {
    id: 6,
    title: "Projet à venir",
    youtubeId: null,
  },
  {
    id: 7,
    title: "Projet à venir",
    youtubeId: null,
  },
   {
    id: 8,
    title: "Projet à venir",
    youtubeId: null,
  },
  {
    id: 9,
    title: "Projet à venir",
    youtubeId: null,
  },
];


// INSTRUCTIONS POUR LES AVIS :
// Pour ajouter un avis, modifiez cette liste.
// 1. Copiez un des blocs `{...}` ci-dessous.
// 2. Collez-le dans la liste REVIEWS.
// 3. Changez l'`id` pour un nouveau numéro unique.
// 4. Mettez le nom du client ou de la chaîne dans `channelName`.
// 5. Donnez une note de 1 à 5 dans `rating`.
// 6. Écrivez le message de l'avis dans `message`.
// 7. Mettez l'`id` de la vidéo correspondante (de la liste VIDEOS ci-dessus) dans `videoId`.
// 8. Si un champ n'est pas encore rempli, mettez `null`. Un point d'interrogation s'affichera.

export const REVIEWS: Review[] = [
  {
    id: 1,
    channelName: null,
    rating: null,
    message: null,
    videoId: null,
  },
  {
    id: 2,
    channelName: null,
    rating: null,
    message: null,
    videoId: null,
  },
  {
    id: 3,
    channelName: null,
    rating: null,
    message: null,
    videoId: null,
  },
  {
    id: 4,
    channelName: null,
    rating: null,
    message: null,
    videoId: null,
  },
];