import { SlideItem, ActivityItem, ProductItem, TestimonialItem, NewsItem, GalleryItem } from '../types';

export const COMPANY_INFO = {
  name: 'FRITAM SARL',
  tagline: "Leader de l'emballage, du conditionnement et de l'exportation de fruits et légumes du Maroc",
  phoneDisplay: '0666831584',
  phoneIntl: '+212666831584',
  email: 'contact@fritam.ma',
  address: 'Nouvelle Ville Tamansourt Tranche 7, Commune Harbil, Marrakech, Maroc',
  city: 'Marrakech',
  country: 'Maroc',
  whatsappUrl: 'https://wa.me/212666831584',
  socials: {
    facebook: 'https://facebook.com/fritamsarl',
    linkedin: 'https://linkedin.com/company/fritamsarl',
    instagram: 'https://instagram.com/fritamsarl',
    whatsapp: 'https://wa.me/212666831584',
  }
};

export const HERO_SLIDES: SlideItem[] = [
  {
    id: 1,
    badge: 'SLIDE 1',
    title: 'FRITAM SARL',
    subtitle: 'Emballage & Conditionnement',
    description: "Leader reconnu de l'export de fruits et légumes frais du Maroc vers les marchés internationaux.",
    buttonText: 'Découvrir nos services',
    bgImage: '/src/assets/images/fritam_hero_pack_1785749439711.jpg'
  },
  {
    id: 2,
    badge: 'SLIDE 2',
    title: 'Export International',
    subtitle: 'Produits frais de qualité',
    description: 'Respect le plus strict des normes sanitaires et phytosanitaires internationales (GLOBALG.A.P, BRCGS).',
    buttonText: 'Nos certifications',
    bgImage: '/src/assets/images/fritam_export_ship_1785749452090.jpg'
  },
  {
    id: 3,
    badge: 'SLIDE 3',
    title: 'Fruits & Agrumes',
    subtitle: 'Produits sélectionnés',
    description: 'Fraîcheur garantie de la récolte au conditionnement frigorifique jusqu’à la livraison finale.',
    buttonText: 'Explorer le catalogue',
    bgImage: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1920&q=80'
  },
  {
    id: 4,
    badge: 'SLIDE 4',
    title: 'Votre partenaire export',
    subtitle: 'Qualité • Fiabilité • Professionnalisme',
    description: 'Une chaîne logistique intégrée garantissant traçabilité et livraison ponctuelle à travers le monde.',
    buttonText: 'Demander un devis',
    bgImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=80'
  }
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'emballage',
    title: 'Emballage',
    icon: 'fa-box-open',
    shortDesc: 'Solutions d’emballage sur-mesure adaptées à chaque marché et type de produit.',
    fullDesc: 'Nous concevons et fournissons des emballages certifiés (cartons télescopiques, barquettes IFCO, filets, alvéoles) préservant la fraîcheur tout en valorisant la présentation commerciale.',
    features: ['Plastique biodégradable & carton recyclé', 'Design personnalisé aux marques clients', 'Aération optimisée pour l’exportation'],
    bgImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'conditionnement',
    title: 'Conditionnement',
    icon: 'fa-gears',
    shortDesc: 'Lignes de tri optique, calibrage de précision et pesage automatisé.',
    fullDesc: 'Notre station de Tamansourt dispose de chaînes modernes de lavage, brossage, séchage, cirage et calibrage électronique selon la taille, le poids et la couleur.',
    features: ['Salles blanches réfrigérées', 'Tri automatique zéro défaut', 'Capacité de 150 tonnes / jour'],
    bgImage: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'export',
    title: 'Export',
    icon: 'fa-earth-africa',
    shortDesc: 'Exportation directe vers l’Union Européenne, le Royaume-Uni, l’Amérique et le Moyen-Orient.',
    fullDesc: 'Gestion complète des formalités douanières, certificats phytosanitaires et autorisations Morocco FoodEx (EACCE) pour des expéditions fluides à l’international.',
    features: ['Certificats de conformité EACCE/FoodEx', 'Agrément douanier simplifié', 'Suivi satellite en temps réel'],
    bgImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'qualite',
    title: 'Contrôle Qualité',
    icon: 'fa-shield-halved',
    shortDesc: 'Inspection à chaque étape, de la cueillette au chargement du conteneur.',
    fullDesc: 'Laboratoire interne vérifiant le taux de sucre (Brix), la fermeté, la température à cœur et l’absence de résidus chimiques conformément aux limites MRL européennes.',
    features: ['Contrôle résiduels MRL strict', 'Traçabilité du lot au verger', 'Certifications GLOBALG.A.P. & BRC'],
    bgImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'transport',
    title: 'Transport',
    icon: 'fa-truck-fast',
    shortDesc: 'Flotte de camion frigo à température contrôlée et géolocalisation 24/7.',
    fullDesc: 'Réseau de transport terrestre et maritime frigorifique préservant la chaîne du froid ininterrompue de Marrakech aux hubs de distribution mondiaux.',
    features: ['Unités frigorifiques multitempératures', 'Contrôle continu de l’hygrométrie', 'Transports maritimes & ro-ro accélérés'],
    bgImage: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'logistique',
    title: 'Logistique',
    icon: 'fa-warehouse',
    shortDesc: 'Entreposage frigorifique de 10 000 m³ avec atmosphère contrôlée.',
    fullDesc: 'Gestion logistique avancée des stocks, étiquetage code-barres GS1 et empotage optimisé de conteneurs 40 pieds Reefer.',
    features: ['Chambres froides pré-refroidissement rapide', 'Système WMS intégré', 'Groupage et empotage sécurisé'],
    bgImage: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80'
  }
];

export const PRODUCTS: ProductItem[] = [
  // --- LEGUMES ---
  {
    id: 'tomate-cerise',
    name: 'Tomate Cerise',
    frenchName: 'Tomate Cerise',
    category: 'LEGUMES',
    categoryLabel: 'Légumes',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
    description: 'Tomates cerises croquantes et très sucrées, cultivées sous serres modernes au Maroc.',
    seasonality: 'Octobre à Juin',
    packagingOptions: ['Barquettes 250g / 500g', 'Carton 3kg', 'Colis vrac 5kg'],
    optimalTemp: '+10°C à +12°C',
    origin: 'Souss-Massa & Chtouka, Maroc',
    popularDestinations: ['France', 'Royaume-Uni', 'Allemagne', 'Pays-Bas'],
    featured: true
  },
  {
    id: 'poivron',
    name: 'Poivron Corne de Bœuf & Poivron',
    frenchName: 'Poivron',
    category: 'LEGUMES',
    categoryLabel: 'Légumes',
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80',
    description: 'Poivrons rouges, verts et jaunes d’une fermeté exceptionnelle et peau lisse brillante.',
    seasonality: 'Toute l’année',
    packagingOptions: ['Carton 5kg', 'Girsac / Filet 1kg', 'Barquettes mix 3 couleurs'],
    optimalTemp: '+8°C à +10°C',
    origin: 'Souss & Marrakech, Maroc',
    popularDestinations: ['Espagne', 'Italie', 'Pologne']
  },
  {
    id: 'haricot-vert',
    name: 'Haricot Vert',
    frenchName: 'Haricot Vert Extra Fin',
    category: 'LEGUMES',
    categoryLabel: 'Légumes',
    image: 'https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=600&q=80',
    description: 'Haricots verts extra-fins équeutés à la main, tendres sans fil.',
    seasonality: 'Novembre à Mai',
    packagingOptions: ['Barquette 250g sous atmosphère', 'Carton 4kg'],
    optimalTemp: '+4°C à +7°C',
    origin: 'Gharb & Marrakech, Maroc',
    popularDestinations: ['France', 'Belgique', 'Suisse'],
    featured: true
  },
  {
    id: 'courgette',
    name: 'Courgette',
    frenchName: 'Courgette Verte',
    category: 'LEGUMES',
    categoryLabel: 'Légumes',
    image: 'https://images.unsplash.com/photo-1598170845058-12ef4a45753b?auto=format&fit=crop&w=600&q=80',
    description: 'Courgettes de taille calibrée, couleur vert intense, chair ferme.',
    seasonality: 'Octobre à Mai',
    packagingOptions: ['Carton 5kg', 'Alvéoles 14/18 pièces'],
    optimalTemp: '+7°C à +10°C',
    origin: 'Marrakech & Souss, Maroc',
    popularDestinations: ['France', 'Espagne', 'Royaume-Uni']
  },
  {
    id: 'aubergine',
    name: 'Aubergine',
    frenchName: 'Aubergine Violacée',
    category: 'LEGUMES',
    categoryLabel: 'Légumes',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80',
    description: 'Aubergines lisses et brillantes de première qualité.',
    seasonality: 'Octobre à Juin',
    packagingOptions: ['Colis 5kg', 'Carton lité 6kg'],
    optimalTemp: '+10°C à +12°C',
    origin: 'Marrakech, Maroc',
    popularDestinations: ['Allemagne', 'France', 'Émirats Arabes Unis']
  },
  {
    id: 'artichaut',
    name: 'Artichaut',
    frenchName: 'Artichaut Violet & Blanc',
    category: 'LEGUMES',
    categoryLabel: 'Légumes',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80',
    description: 'Artichauts frais du Maroc, cœurs tendres et généreux.',
    seasonality: 'Décembre à Avril',
    packagingOptions: ['Carton 24/30 pièces', 'Colis bois traditionnel'],
    optimalTemp: '+2°C à +4°C',
    origin: 'Gharb & Saïss, Maroc',
    popularDestinations: ['Italie', 'France', 'Espagne']
  },
  {
    id: 'brocoli',
    name: 'Brocoli',
    frenchName: 'Brocoli Frais',
    category: 'LEGUMES',
    categoryLabel: 'Légumes',
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=600&q=80',
    description: 'Têtes compactes de couleur vert profond, riches en nutriments.',
    seasonality: 'Novembre à Mars',
    packagingOptions: ['Filmé individuel', 'Carton 5kg avec glace fraîche'],
    optimalTemp: '+0°C à +2°C',
    origin: 'Haouz & Saïss, Maroc',
    popularDestinations: ['Royaume-Uni', 'Scandinavie']
  },
  {
    id: 'carotte',
    name: 'Carotte',
    frenchName: 'Carotte Lavée & Calibrée',
    category: 'LEGUMES',
    categoryLabel: 'Légumes',
    image: 'https://images.unsplash.com/photo-1598170845058-12ef4a45753b?auto=format&fit=crop&w=600&q=80',
    description: 'Carottes croquantes et sucrées, lavées et polies avec soin.',
    seasonality: 'Toute l’année',
    packagingOptions: ['Sachet polyéthylène 1kg / 5kg', 'Sac Big Bag 1 tonne'],
    optimalTemp: '+1°C à +3°C',
    origin: 'Marrakech & Doukkala, Maroc',
    popularDestinations: ['Afrique de l’Ouest', 'Europe']
  },

  // --- FRUITS ---
  {
    id: 'myrtille',
    name: 'Myrtille',
    frenchName: 'Myrtille Fraîche',
    category: 'FRUITS',
    categoryLabel: 'Fruits',
    image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=600&q=80',
    description: 'Myrtilles de gros calibre (16mm+), extrêmement sucrées et croquantes.',
    seasonality: 'Janvier à Mai',
    packagingOptions: ['Ravier 125g / 250g', 'Carton 1.5kg'],
    optimalTemp: '+1°C à +3°C',
    origin: 'Loukkos & Agadir, Maroc',
    popularDestinations: ['Royaume-Uni', 'Allemagne', 'Hollande', 'Émirats Arabes Unis'],
    featured: true
  },
  {
    id: 'fraise',
    name: 'Fraise',
    frenchName: 'Fraise de Larache & Agadir',
    category: 'FRUITS',
    categoryLabel: 'Fruits',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80',
    description: 'Fraises parfumées rouge vif, soigneusement cueillies le matin.',
    seasonality: 'Décembre à Mai',
    packagingOptions: ['Barquette 250g / 500g', 'Carton 2kg'],
    optimalTemp: '+2°C à +4°C',
    origin: 'Gharb & Souss, Maroc',
    popularDestinations: ['France', 'Russie', 'Moyen-Orient'],
    featured: true
  },
  {
    id: 'framboise',
    name: 'Framboise',
    frenchName: 'Framboise Premium',
    category: 'FRUITS',
    categoryLabel: 'Fruits',
    image: 'https://images.unsplash.com/photo-1577069861033-55d04ace4ef0?auto=format&fit=crop&w=600&q=80',
    description: 'Framboises d’une fermeté remarquable et goût très équilibré.',
    seasonality: 'Octobre à Mai',
    packagingOptions: ['Ravier 125g', 'Colis 1.2kg (12 ravierte)'],
    optimalTemp: '+2°C à +3°C',
    origin: 'Loukkos & Souss, Maroc',
    popularDestinations: ['Suisse', 'Royaume-Uni', 'France']
  },
  {
    id: 'avocat',
    name: 'Avocat Hass & Bacon',
    frenchName: 'Avocat Hass',
    category: 'FRUITS',
    categoryLabel: 'Fruits',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80',
    description: 'Avocats Hass riches en huile, chair crémeuse idéale pour l’export.',
    seasonality: 'Novembre à Avril',
    packagingOptions: ['Carton 4kg (calibres 12 à 24)', 'Barquette duo prêt à consommer'],
    optimalTemp: '+5°C à +7°C',
    origin: 'Gharb & Larache, Maroc',
    popularDestinations: ['Espagne', 'France', 'Allemagne'],
    featured: true
  },
  {
    id: 'pasteque',
    name: 'Pastèque',
    frenchName: 'Pastèque de Zagora & Souss',
    category: 'FRUITS',
    categoryLabel: 'Fruits',
    image: 'https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?auto=format&fit=crop&w=600&q=80',
    description: 'Pastèques sucrées gorgées de soleil, chair rouge vif très juteuse.',
    seasonality: 'Avril à Juillet',
    packagingOptions: ['Bins bois 300kg', 'Carton individuel 10kg'],
    optimalTemp: '+10°C à +12°C',
    origin: 'Zagora, Taroudant & Souss, Maroc',
    popularDestinations: ['Espagne', 'France', 'Italie', 'Pologne']
  },
  {
    id: 'melon-charentais',
    name: 'Melon Charentais',
    frenchName: 'Melon Charentais Jaune',
    category: 'FRUITS',
    categoryLabel: 'Fruits',
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80',
    description: 'Melons extrêmement parfumés, taux de sucre Brix > 13°.',
    seasonality: 'Mars à Juin',
    packagingOptions: ['Carton 5kg (calibres 8, 9, 10, 12)', 'Colis lité'],
    optimalTemp: '+8°C à +10°C',
    origin: 'Marrakech & Dakhla, Maroc',
    popularDestinations: ['France', 'Belgique', 'Suisse']
  },
  {
    id: 'grenade',
    name: 'Grenade Sefri',
    frenchName: 'Grenade du Maroc',
    category: 'FRUITS',
    categoryLabel: 'Fruits',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80',
    description: 'Grenades Sefri d’Oulad Abdellah, grains tendres et sucrés.',
    seasonality: 'Septembre à Décembre',
    packagingOptions: ['Carton 4.5kg / 9kg', 'Bins 250kg'],
    optimalTemp: '+7°C à +9°C',
    origin: 'Fquih Ben Salah & Marrakech, Maroc',
    popularDestinations: ['Russie', 'Allemagne', 'Moyen-Orient']
  },

  // --- AGRUMES ---
  {
    id: 'clementine-nadorcott',
    name: 'Clémentine Nadorcott & Nour',
    frenchName: 'Clémentine & Mandarine',
    category: 'AGRUMES',
    categoryLabel: 'Agrumes',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80',
    description: 'La célèbre clémentine Nadorcott du Maroc, facile à éplucher et sans pépins.',
    seasonality: 'Novembre à Mars',
    packagingOptions: ['Carton 10kg / 15kg', 'Filet Girsac 1kg / 2kg', 'Plateau bois 2 rangs'],
    optimalTemp: '+4°C à +6°C',
    origin: 'Souss-Massa, Berkane & Haouz, Maroc',
    popularDestinations: ['Canada', 'États-Unis', 'France', 'Royaume-Uni', 'Russie'],
    featured: true
  },
  {
    id: 'orange-maroc-late',
    name: 'Orange Maroc Late & Navel',
    frenchName: 'Orange du Maroc',
    category: 'AGRUMES',
    categoryLabel: 'Agrumes',
    image: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=80',
    description: 'Oranges à jus exceptionnelles, récoltées à maturité optimale.',
    seasonality: 'Décembre à Juillet',
    packagingOptions: ['Sac filet 5kg / 10kg', 'Carton telescopique 15kg'],
    optimalTemp: '+4°C à +7°C',
    origin: 'Gharb, Souss & Berkane, Maroc',
    popularDestinations: ['Pays-Bas', 'Allemagne', 'Émirats Arabes Unis']
  },
  {
    id: 'citron',
    name: 'Citron Eureka & Verna',
    frenchName: 'Citron Jaune',
    category: 'AGRUMES',
    categoryLabel: 'Agrumes',
    image: 'https://images.unsplash.com/photo-1534531141161-e41d133a8979?auto=format&fit=crop&w=600&q=80',
    description: 'Citrons jaunes bien juteux à forte teneur en acide citrique naturel.',
    seasonality: 'Toute l’année',
    packagingOptions: ['Carton 10kg', 'Filet 500g / 1kg'],
    optimalTemp: '+8°C à +10°C',
    origin: 'Souss & Haouz, Maroc',
    popularDestinations: ['Europe de l’Est', 'Moyen-Orient']
  },
  {
    id: 'pamplemousse',
    name: 'Pamplemousse Star Ruby',
    frenchName: 'Pamplemousse / Pomelo',
    category: 'AGRUMES',
    categoryLabel: 'Agrumes',
    image: 'https://images.unsplash.com/photo-1577234286642-fc512a5f8f11?auto=format&fit=crop&w=600&q=80',
    description: 'Pomelos à chair rouge intense, très juteux et équilibrés.',
    seasonality: 'Octobre à Mars',
    packagingOptions: ['Carton 15kg', 'Bins 300kg'],
    optimalTemp: '+10°C à +12°C',
    origin: 'Souss & Haouz, Maroc',
    popularDestinations: ['France', 'Allemagne']
  },

  // --- HERBES AROMATIQUES ---
  {
    id: 'menthe',
    name: 'Menthe Fraîche Marocaine',
    frenchName: 'Menthe Fraîche',
    category: 'HERBES',
    categoryLabel: 'Herbes',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
    description: 'Menthe viride parfumée aux feuilles vertes généreuses, incontournable.',
    seasonality: 'Toute l’année',
    packagingOptions: ['Botte 100g / 200g', 'Carton isotherme avec glace 3kg'],
    optimalTemp: '+2°C à +4°C',
    origin: 'Marrakech & Meknès, Maroc',
    popularDestinations: ['France', 'Espagne', 'Italie', 'Belgique'],
    featured: true
  },
  {
    id: 'persil-coriandre',
    name: 'Persil & Coriandre',
    frenchName: 'Persil Plat & Coriandre',
    category: 'HERBES',
    categoryLabel: 'Herbes',
    image: 'https://images.unsplash.com/photo-1588879460618-9249e7d947d1?auto=format&fit=crop&w=600&q=80',
    description: 'Herbes fraîches coupées quotidiennement, tiges bien fermes et aromatiques.',
    seasonality: 'Toute l’année',
    packagingOptions: ['Carton vrac 4kg', 'Sachet fraicheur microperforé 50g'],
    optimalTemp: '+1°C à +3°C',
    origin: 'Marrakech & Haouz, Maroc',
    popularDestinations: ['Europe de l’Ouest', 'Royaume-Uni']
  },
  {
    id: 'basilic-romarin-thym',
    name: 'Romarin, Thym & Basilic',
    frenchName: 'Herbes Fines Méditerranéennes',
    category: 'HERBES',
    categoryLabel: 'Herbes',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80',
    description: 'Thym sauvage, romarin des montagnes et basilic vert cultivés sous climat méditerranéen.',
    seasonality: 'Toute l’année',
    packagingOptions: ['Barquette 30g / 50g', 'Carton export 2kg'],
    optimalTemp: '+4°C à +8°C',
    origin: 'Atlas & Marrakech, Maroc',
    popularDestinations: ['France', 'Suisse', 'Allemagne', 'Moyen-Orient']
  }
];

export const WHY_US_BLOCKS = [
  {
    icon: 'fa-award',
    title: 'Qualité Premium',
    description: 'Sélection rigoureuse des meilleurs produits frais cultivés selon des protocoles d’agriculture raisonnée.'
  },
  {
    icon: 'fa-earth-americas',
    title: 'Export International',
    description: 'Présence logistique maîtrisée vers plus de 25 pays en Europe, Amérique du Nord, Asie et Golfe Persique.'
  },
  {
    icon: 'fa-certificate',
    title: 'Respect des Normes',
    description: 'Conformité totale avec les standards sanitaires mondiaux : GLOBALG.A.P, BRCGS Food, IFS et EACCE FoodEx.'
  },
  {
    icon: 'fa-boxes-packing',
    title: 'Conditionnement Moderne',
    description: 'Lignes automatisées de calibrage optique, chambres d’atmosphère contrôlée et emballages éco-responsables.'
  },
  {
    icon: 'fa-truck-ramp-box',
    title: 'Livraison Rapide',
    description: 'Chaîne du froid ininterrompue et expéditions express garantissant une fraîcheur maximale en linéaire.'
  },
  {
    icon: 'fa-face-smile-beam',
    title: 'Satisfaction Client',
    description: 'Accompagnement personnalisé 24/7, réactivité de cotation et partenariats durables basés sur la confiance.'
  }
];

export const STATS_COUNTERS = [
  { number: '40+', label: 'Produits', detail: 'Variétés d’Agrumes, Fruits & Légumes' },
  { number: '100%', label: 'Qualité', detail: 'Conformité Sanitaire & Traçabilité' },
  { number: '24/7', label: 'Support', detail: 'Assistance Logistique & Commerciale' },
  { number: 'International', label: 'Export', detail: 'Expéditions vers 25+ Pays' }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    author: 'Jean-Pierre Dubois',
    role: 'Directeur des Achats Produits Frais',
    company: 'Import Distribution Europe (France)',
    country: 'France',
    rating: 5,
    comment: "FRITAM SARL est notre partenaire de confiance au Maroc depuis plus de 5 ans. La régularité du calibrage de la clémentine Nadorcott et de la tomate cerise est irréprochable. Leurs équipes logistiques sont extrêmement réactives.",
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't2',
    author: 'Sarah Jenkins',
    role: 'Senior Category Manager',
    company: 'FreshSelect UK Supermarkets',
    country: 'Royaume-Uni',
    rating: 5,
    comment: "Excellent packaging standards and perfect compliance with MRL residues. FRITAM delivers top-grade berries and fresh herbs with zero delays at UK customs. Highly recommended exporter!",
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't3',
    author: 'Tariq Al-Mansoori',
    role: 'CEO',
    company: 'Gulf Fresh Food Import LLC',
    country: 'Émirats Arabes Unis',
    rating: 5,
    comment: "Des avocats Hass et des fraises marocaines d'une qualité gustative remarquable. Le conditionnement spécial transport aérien est parfait. Un partenariat solide fondé sur le respect des engagements.",
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  }
];

export const NEWS_ARTICLES: NewsItem[] = [
  {
    id: 'n1',
    title: 'Lancement de la nouvelle campagne d’exportation des Clémentines Nadorcott 2026',
    date: '15 Janvier 2026',
    category: 'Agrumes & Export',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=800&q=80',
    excerpt: 'FRITAM SARL inaugure sa nouvelle ligne de calibrage électronique ultra-précise pour la saison d’export des agrumes.',
    content: "Cette année, la récolte marocaine offre un taux de sucre exceptionnel et des calibres idéaux pour les marchés européens et nord-américains. Grâce à l’installation de nos nouvelles lignes optiques, FRITAM garantit un tri parfait et un conditionnement respectueux des fruits.",
    author: 'Équipe Commerciale FRITAM'
  },
  {
    id: 'n2',
    title: 'Obtention du renouvellement de la certification BRCGS Food V9 avec Mention A+',
    date: '02 Février 2026',
    category: 'Qualité & Normes',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Notre station de conditionnement à Tamansourt réaffirme son engagement envers la sécurité alimentaire mondiale.',
    content: "À l’issue de l’audit annuel indépendant, la station FRITAM SARL a décroché la note maximale BRCGS Food Version 9. Ce succès atteste de l’excellence de nos contrôles sanitaires, de notre hygiène et de la traçabilité complète de nos produits.",
    author: 'Département Qualité'
  },
  {
    id: 'n3',
    title: 'Adoption de cartons 100% recyclables et alvéoles biodégradables',
    date: '20 Mars 2026',
    category: 'RSE & Développement Durable',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Engagement écologique : FRITAM passe au packaging éco-responsable pour l’ensemble de ses expéditions vers l’UE.',
    content: "Dans le cadre de notre démarche éco-responsable, nous avons remplacé l’ensemble des emballages plastiques à usage unique par des solutions en fibre végétale compostable et carton certifié FSC.",
    author: 'Direction Générale'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Station de conditionnement Tamansourt',
    category: 'conditionnement',
    categoryLabel: 'Conditionnement',
    image: '/src/assets/images/fritam_hero_pack_1785749439711.jpg',
    caption: 'Chambre de triage optique automatisée et conditionnement frigorifique.'
  },
  {
    id: 'g2',
    title: 'Logistique Maritime & Reefer',
    category: 'export',
    categoryLabel: 'Exportation',
    image: '/src/assets/images/fritam_export_ship_1785749452090.jpg',
    caption: 'Chargement des conteneurs frigorifiques à destination des ports européens.'
  },
  {
    id: 'g3',
    title: 'Vergers d’Agrumes en Souss-Massa',
    category: 'champs',
    categoryLabel: 'Nos Vergers',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80',
    caption: 'Cueillette manuelle des clémentines Nadorcott à maturité idéale.'
  },
  {
    id: 'g4',
    title: 'Laboratoire de Contrôle Qualité',
    category: 'qualite',
    categoryLabel: 'Contrôle Qualité',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    caption: 'Mesure du taux de sucre Brix et contrôle d’absence de résidus.'
  },
  {
    id: 'g5',
    title: 'Culture de Berries sous serres technologiques',
    category: 'champs',
    categoryLabel: 'Nos Vergers',
    image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=800&q=80',
    caption: 'Projet myrtilles et framboises à Larache & Agadir.'
  },
  {
    id: 'g6',
    title: 'Emballage & Palettisation Export',
    category: 'conditionnement',
    categoryLabel: 'Conditionnement',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    caption: 'Palettisation aux normes euro et cerclage renforcé avec coin de protection.'
  }
];
