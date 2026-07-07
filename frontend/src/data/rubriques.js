import { withBase } from '../lib/basePath.js'

import brestImg from '../assets/Brest.jpg'
import antsirananaImg from '../assets/Antsiranana.jpg'
import ramenaImg from '../assets/accueil.jpg'
import joffrevilleImg from '../assets/Joffreville.jpg'
import ambilobeImg from '../assets/Ambilobe.jpg'
import ambanjaImg from '../assets/Ambanja.jpg'
import nosyBeImg from '../assets/Nosy Be.jpg'
import sambavaImg from '../assets/Sambava.jpg'
import diegoSuarezImg from '../assets/diego-suarez.jpg'
import diego4Img from '../assets/diego4.jpg'
import diego5Img from '../assets/diego5.jpg'
import painSucreJourImg from '../assets/pain-sucre-jour.jpg'
import sucreCoucherImg from '../assets/sucre-coucher-soleil.jpg'

/* Ancres de la one-page accessibles en URL directe (/carte, /contact…).
   « presentation » et « histoire » restent des ancres internes de l'intro
   immersive (CTA « Découvrir ») ; « missions » est devenu une vraie page. */
export const SECTIONS_ACCUEIL = new Set([
  'accueil',
  'carte',
  'qui-sommes-nous',
  'mot-presidente',
  'presentation-association',
  'objectifs-association',
  'presentation',
  'histoire',
  'soutenir',
  'faq',
  'contact',
])

/* Sous-rubriques de « Qui sommes-nous » — ancres de la one-page. */
export const QSN_SOUS_RUBRIQUES = [
  { id: 'mot-presidente', label: 'Mot de la Présidente' },
  { id: 'presentation-association', label: 'Présentation' },
  { id: 'objectifs-association', label: 'Objectifs' },
]

/* Rubriques principales à pages dédiées. Source unique pour la navbar,
   le footer, les aperçus de la page d'accueil et les pages hub. */
export const RUBRIQUES = [
  {
    id: 'association',
    label: 'Association',
    path: '/association',
    eyebrow: 'Le cadre',
    apercu: {
      titre: 'Une association déclarée, un cadre clair',
      texte:
        "Statuts, SIRENE, bureau brestois et antenne de Diego : le cadre de l'association depuis 1997.",
      image: brestImg,
      align: 'left',
    },
    hero: {
      image: brestImg,
      lead: "Association de solidarité internationale régie par la loi de 1901, créée à Brest en 1997. Cette rubrique rassemble ses documents fondateurs et son organisation.",
    },
    enfants: [
      {
        path: '/association/repertoire-sirene',
        label: 'Répertoire SIRENE',
        resume:
          "L'identité administrative de l'association : immatriculation, forme juridique et objet déclaré.",
      },
      {
        path: '/association/statuts',
        label: 'Statuts',
        resume:
          "Le texte fondateur : objet, siège, membres et fonctionnement de l'association.",
      },
      {
        path: '/association/reglement-interieur',
        label: 'Règlement intérieur',
        resume:
          'Les règles de vie interne qui complètent les statuts au quotidien.',
      },
      {
        path: '/association/administration',
        label: 'Administration',
        resume:
          "Le bureau brestois et l'antenne locale de Diego, deux équipes complémentaires.",
      },
    ],
  },
  {
    id: 'evenements',
    label: 'Événements',
    path: '/evenements',
    eyebrow: "La vie de l'association",
    apercu: {
      titre: "Une association vivante toute l'année",
      texte:
        'Repas malgache, marchés solidaires, collectes : les actualités et les prochains rendez-vous.',
      image: ramenaImg,
      align: 'right',
    },
    hero: {
      image: diego4Img,
      lead: 'Actualités, rendez-vous et temps forts qui rythment la vie de Diego Brest, à Brest comme à Antsiranana.',
    },
    enfants: [
      {
        path: '/evenements/actualites',
        label: 'Actualités',
        resume:
          "Les dernières nouvelles de l'association : missions, collectes et rencontres.",
      },
      {
        path: '/evenements/calendrier',
        label: 'Calendrier',
        resume:
          "Les rendez-vous réguliers et les prochaines dates de l'association.",
      },
    ],
  },
  {
    id: 'sciences-humaines',
    label: 'Sciences humaines',
    path: '/sciences-humaines',
    eyebrow: 'Connaître le territoire',
    apercu: {
      titre: 'Comprendre Diego-Suarez et Madagascar',
      texte:
        'Histoire et géographie du Grand Nord malgache et de la Grande Île.',
      image: painSucreJourImg,
      align: 'left',
    },
    hero: {
      image: painSucreJourImg,
      lead: "Deux dossiers pour situer l'action de l'association : la ville de Diego-Suarez et l'île de Madagascar, racontées par leur histoire et leur géographie.",
    },
    enfants: [
      {
        path: '/sciences-humaines/diego-suarez',
        label: 'Diego-Suarez',
        resume:
          "Antsiranana, « là où il y a du sel » : histoire et géographie de la ville et de sa baie.",
        chapitres: ['Histoire', 'Géographie'],
      },
      {
        path: '/sciences-humaines/madagascar',
        label: 'Madagascar',
        resume:
          "La Grande Île de l'océan Indien : repères historiques et géographiques.",
        chapitres: ['Histoire', 'Géographie'],
      },
    ],
  },
  {
    id: 'missions',
    label: 'Missions',
    path: '/missions',
    eyebrow: 'Nos actions',
    apercu: {
      titre: 'Des missions concrètes sur le terrain',
      texte:
        "Santé, technique, parrainage, éducation : nos actions dans la province d'Antsiranana.",
      image: sucreCoucherImg,
      align: 'right',
    },
    hero: {
      image: sucreCoucherImg,
      lead: "Depuis 1997, l'association agit au plus près des besoins exprimés localement, avec des partenaires de terrain et une convention santé avec le CHU de Brest.",
    },
    enfants: [
      {
        path: '/missions/medicales-techniques',
        label: 'Médicales et techniques',
        resume:
          'Formation des soignants, remise en état des dispensaires, matériel médical et maintenance.',
      },
      {
        path: '/missions/parrainage',
        label: 'Parrainage',
        resume:
          "Accompagner la scolarité d'enfants de la région de Diego, dans la durée.",
      },
      {
        path: '/missions/educatives-culturelles',
        label: 'Éducatives et culturelles',
        resume:
          'Manuels scolaires, bibliothèque universitaire, livres, sport et vie culturelle.',
      },
    ],
  },
]

/* Images d'illustration des pages de contenu. */
export const PAGE_IMAGES = {
  sirene: brestImg,
  statuts: antsirananaImg,
  reglement: ambanjaImg,
  administration: nosyBeImg,
  actualites: diego4Img,
  calendrier: ramenaImg,
  diegoSuarez: diegoSuarezImg,
  madagascar: withBase('scenes/madagascar%20satelite.jpg'),
  missionMedicale: sambavaImg,
  missionParrainage: joffrevilleImg,
  missionEducative: ambilobeImg,
  histoire: diego5Img,
}
