
import imgAntsiranana from '../../../assets/Antsiranana.jpg'
import imgRamena from '../../../assets/Ramena.jpg'
import imgJoffreville from '../../../assets/Joffreville.jpg'
import imgAmbilobe from '../../../assets/Ambilobe.jpg'
import imgAmbanja from '../../../assets/Ambanja.jpg'
import imgNosyBe from '../../../assets/Nosy Be.jpg'
import imgSambava from '../../../assets/Sambava.jpg'

export const MAP_HUB = 'antsiranana'
export const MAP_CENTER = [-12.6, 49.1]
export const MAP_ZOOM = 7

export const CITIES = [
  {
    id: 'antsiranana',
    name: 'Antsiranana',
    image: imgAntsiranana,
    coords: [-12.2787, 49.2917],
    region: 'Diana',
    district: 'Antsiranana I',
    population: '≈ 115 000 habitants',
    surface: '≈ 47 km²',
    energy: 'Réseau urbain',
    csb: 'CSB II Antsiranana',
    actions: ['Santé', 'Coordination locale', 'Histoire Brest–Diego'],
    summary:
      'Ville portuaire historique du nord de Madagascar, anciennement Diego-Suarez.',
  },
  {
    id: 'ramena',
    name: 'Ramena',
    image: imgRamena,
    coords: [-12.3167, 49.35],
    region: 'Diana',
    district: 'Antsiranana II',
    population: '≈ 6 000 habitants',
    surface: '≈ 35 km²',
    energy: 'Réseau partiel et solaire',
    csb: 'CSB II Ramena',
    actions: ['Santé', 'Électrification'],
    summary: "Commune côtière proche d'Antsiranana.",
  },
  {
    id: 'joffreville',
    name: 'Joffreville',
    image: imgJoffreville,
    coords: [-12.5, 49.2167],
    region: 'Diana',
    district: 'Antsiranana II',
    population: '≈ 8 000 habitants',
    surface: '≈ 60 km²',
    energy: 'Réseau partiel et solaire',
    csb: 'CSB Joffreville',
    actions: ['Santé', 'Électrification'],
    summary: "Localité située près de la Montagne d'Ambre.",
  },
  {
    id: 'ambilobe',
    name: 'Ambilobe',
    image: imgAmbilobe,
    coords: [-13.2, 49.05],
    region: 'Diana',
    district: 'Ambilobe',
    population: '≈ 65 000 habitants',
    surface: '≈ 120 km²',
    energy: 'Réseau local',
    csb: 'CSB II Ambilobe',
    actions: ['Santé', 'Logistique'],
    summary: 'Commune importante située sur un axe majeur de la région Diana.',
  },
  {
    id: 'ambanja',
    name: 'Ambanja',
    image: imgAmbanja,
    coords: [-13.6833, 48.45],
    region: 'Diana',
    district: 'Ambanja',
    population: '≈ 45 000 habitants',
    surface: '≈ 85 km²',
    energy: 'Réseau local',
    csb: 'CSB II Ambanja',
    actions: ['Santé', 'Parrainage'],
    summary: "Ville du nord-ouest de Madagascar au cœur d'une zone agricole.",
  },
  {
    id: 'nosybe',
    name: 'Nosy Be',
    image: imgNosyBe,
    coords: [-13.315, 48.259],
    region: 'Diana',
    district: 'Nosy Be',
    population: '≈ 110 000 habitants',
    surface: '≈ 320 km²',
    energy: 'Réseau local',
    csb: 'CSB II Nosy Be',
    actions: ['Santé', 'Suivi des besoins'],
    summary: 'Île du nord-ouest de Madagascar.',
  },
  {
    id: 'sambava',
    name: 'Sambava',
    image: imgSambava,
    coords: [-14.2667, 50.1667],
    region: 'Sava',
    district: 'Sambava',
    population: '≈ 85 000 habitants',
    surface: '≈ 88 km²',
    energy: 'Réseau local',
    csb: 'Centre de soins oculaires de Sambava',
    actions: ['Santé', 'Soins oculaires'],
    summary:
      "Ville mentionnée dans les actions de santé soutenues par l'association.",
  },
]
