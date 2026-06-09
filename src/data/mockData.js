// Données fictives pour le site DzairWear (Streetwear Algérien)

export const CATEGORIES = [
  {
    id: 'homme',
    nom: 'Homme',
    description: 'Hoodies oversized, cargos techwear et t-shirts graphiques.',
    image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'femme',
    nom: 'Femme',
    description: 'Ensembles confortables, crop hoodies et streetwear minimaliste.',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'enfant',
    nom: 'Enfant',
    description: 'Mini streetwear confortable et résistant pour les jeunes branchés.',
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'accessoires',
    nom: 'Accessoires',
    description: 'Casquettes, sacoches tactiques, chaussettes et bonnets.',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=600&auto=format&fit=crop'
  }
];

export const BANNIERES_PROMO = [
  {
    id: 1,
    titre: 'COLLECTION ÉTÉ DZAIR',
    sousTitre: 'Style urbain inspiré d\'Alger la Blanche',
    texteBouton: 'Acheter maintenant',
    lien: '/catalogue?categorie=homme',
    // Image fixe : Homme look streetwear urbain
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1600&auto=format&fit=crop',
    badge: 'NOUVEAU'
  },
  {
    id: 2,
    titre: '-20% SUR TOUT LE STREETWEAR',
    sousTitre: 'Utilisez le code promo DZAIR20 au panier',
    texteBouton: 'Découvrir la collection',
    lien: '/catalogue',
    // Image fixe : Groupe style urbain / sneakers
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1600&auto=format&fit=crop',
    badge: 'PROMO'
  },
  {
    id: 3,
    titre: 'LIVRAISON GRATUITE SUR 58 WILAYAS',
    sousTitre: 'Pour toute commande supérieure à 8000 DA',
    texteBouton: 'Voir le catalogue',
    lien: '/catalogue',
    // Image fixe : Casquette et vêtements pliés style shop
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop',
    badge: 'OFFRE LIMITÉE'
  }
];

export const PRODUITS = [
  {
    id: 1,
    nom: 'Hoodie Oversize "Makam 99"',
    description: 'Sweat à capuche oversize coupe streetwear premium. Logo brodé au fil d\'or sur le torse représentant le monument des Martyrs. Confectionné dans un molleton lourd très confortable pour les soirées fraîches d\'Alger.',
    composition: '80% Coton Premium, 20% Polyester Molletonné Lourd (380 GSM).',
    prix: 6500,
    prixSolde: 5200,
    enSolde: true,
    nouveau: true,
    meilleureVente: true,
    categorie: 'homme',
    imagePrincipale: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop',
    tailles: ['S', 'M', 'L', 'XL', 'XXL'],
    couleurs: [
      { nom: 'Noir Profond', code: '#0A0A0A' },
      { nom: 'Vert Algérie', code: '#14532D' },
      { nom: 'Sable Désert', code: '#D7C49E' }
    ],
    stock: 15,
    wilayasExclusives: false
  },
  {
    id: 2,
    nom: 'Cargo Jogger "El-Bahdja" Noir',
    description: 'Pantalon cargo style techwear ajusté avec chevilles élastiques et poches cargo latérales renforcées. Conçu pour le mouvement et le style urbain quotidien.',
    composition: '98% Coton Twill, 2% Élasthanne.',
    prix: 4800,
    enSolde: false,
    nouveau: true,
    meilleureVente: true,
    categorie: 'homme',
    imagePrincipale: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=600&auto=format&fit=crop',
    tailles: ['XS', 'S', 'M', 'L', 'XL'],
    couleurs: [
      { nom: 'Noir Tactique', code: '#1A1A1A' },
      { nom: 'Kaki Olive', code: '#3F4E3F' }
    ],
    stock: 8,
    wilayasExclusives: false
  },
  {
    id: 3,
    nom: 'T-Shirt Heavyweight "Casbah Culture"',
    description: 'T-shirt épais coupe carrée (boxy fit) avec graphisme sérigraphié haute définition au dos célébrant l\'architecture de la Casbah d\'Alger. Col rond épais.',
    composition: '100% Coton peigné lourd (240 GSM).',
    prix: 3200,
    enSolde: false,
    nouveau: true,
    meilleureVente: false,
    categorie: 'homme',
    imagePrincipale: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=600&auto=format&fit=crop',
    tailles: ['M', 'L', 'XL', 'XXL'],
    couleurs: [
      { nom: 'Blanc Pur', code: '#FFFFFF' },
      { nom: 'Beige Crème', code: '#F5F5DC' }
    ],
    stock: 25,
    wilayasExclusives: false
  },
  {
    id: 4,
    nom: 'Crop Hoodie "Femme Dzair" Pastel',
    description: 'Sweat à capuche court pour femme avec broderie fine sur la manche. Matière molletonnée ultra douce et coupe décontractée pour un style streetwear casual.',
    composition: '85% Coton Biologique, 15% Polyester Recyclé.',
    prix: 5800,
    prixSolde: 4600,
    enSolde: true,
    nouveau: false,
    meilleureVente: true,
    categorie: 'femme',
    imagePrincipale: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop',
    tailles: ['XS', 'S', 'M', 'L'],
    couleurs: [
      { nom: 'Rose Poudré', code: '#FBCFE8' },
      { nom: 'Bleu Sidi Bou', code: '#BAE6FD' }
    ],
    stock: 12,
    wilayasExclusives: false
  },
  {
    id: 5,
    nom: 'Pantalon Cargo Femme "Lalla" Beige',
    description: 'Pantalon cargo taille haute pour femme avec sangles ajustables et poches cargo multiples. Coupe large fluide inspirée du streetwear moderne.',
    composition: '100% Coton Ripstop ultra-résistant.',
    prix: 5200,
    enSolde: false,
    nouveau: true,
    meilleureVente: false,
    categorie: 'femme',
    imagePrincipale: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=600&auto=format&fit=crop',
    tailles: ['S', 'M', 'L'],
    couleurs: [
      { nom: 'Sable Algérois', code: '#EAE0D5' },
      { nom: 'Vert Forêt', code: '#2D3A2E' }
    ],
    stock: 10,
    wilayasExclusives: false
  },
  {
    id: 6,
    nom: 'Casquette Trucker "Oran la Radieuse"',
    description: 'Casquette style trucker avec panneau avant en mousse arborant un logo brodé vintage et filet respirant à l\'arrière. Attache réglable classique.',
    composition: 'Panneau avant 100% Polyester, Filet 100% Nylon.',
    prix: 2500,
    enSolde: false,
    nouveau: false,
    meilleureVente: true,
    categorie: 'accessoires',
    imagePrincipale: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1595642527925-4d41cb781653?q=80&w=600&auto=format&fit=crop',
    tailles: ['Taille Unique'],
    couleurs: [
      { nom: 'Noir / Blanc', code: '#1A1A1A' },
      { nom: 'Kaki / Crème', code: '#4B5320' }
    ],
    stock: 40,
    wilayasExclusives: false
  },
  {
    id: 7,
    nom: 'T-Shirt Kid "Mini Rebel" Vert',
    description: 'T-shirt épais et doux pour enfant avec imprimé ludique "Mini Rebel" à l\'avant. Conçu pour résister aux jeux tout en gardant un look urbain ultra stylé.',
    composition: '100% Coton peigné hypoallergénique.',
    prix: 2200,
    enSolde: false,
    nouveau: true,
    meilleureVente: false,
    categorie: 'enfant',
    imagePrincipale: 'https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=600&auto=format&fit=crop',
    tailles: ['4 ans', '6 ans', '8 ans', '10 ans', '12 ans'],
    couleurs: [
      { nom: 'Vert Algérie', code: '#166534' },
      { nom: 'Gris Chiné', code: '#9CA3AF' }
    ],
    stock: 18,
    wilayasExclusives: false
  },
  {
    id: 8,
    nom: 'Sweat Kid "Junior Nomad" Noir',
    description: 'Sweat col rond confortable pour enfant avec motif nomade imprimé en encres écologiques sans solvant. Molleton doux brossé à l\'intérieur.',
    composition: '80% Coton, 20% Polyester Molleton Doux.',
    prix: 3800,
    prixSolde: 3000,
    enSolde: true,
    nouveau: false,
    meilleureVente: true,
    categorie: 'enfant',
    imagePrincipale: 'https://images.unsplash.com/photo-1609902726285-00668009f004?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=600&auto=format&fit=crop',
    tailles: ['6 ans', '8 ans', '10 ans', '12 ans'],
    couleurs: [
      { nom: 'Noir Profond', code: '#0A0A0A' },
      { nom: 'Beige Sable', code: '#D7C49E' }
    ],
    stock: 14,
    wilayasExclusives: false
  },
  {
    id: 9,
    nom: 'Sacoche Tactique "Dunes" Chest Bag',
    description: 'Sacoche de poitrine utilitaire réglable avec plusieurs compartiments à fermeture éclair zippés, boucles rapides et système d\'attache Molle.',
    composition: '100% Cordura Nylon imperméable haute densité.',
    prix: 4200,
    enSolde: false,
    nouveau: true,
    meilleureVente: false,
    categorie: 'accessoires',
    imagePrincipale: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop',
    tailles: ['Taille Unique'],
    couleurs: [
      { nom: 'Noir Tactique', code: '#0A0A0A' },
      { nom: 'Sable Désert', code: '#C2B280' }
    ],
    stock: 15,
    wilayasExclusives: false
  },
  {
    id: 10,
    nom: 'Sweat Oversize "Constantine Ponts"',
    description: 'Sweat-shirt col rond sans capuche (Crewneck) avec broderie artistique minimaliste représentant le célèbre pont suspendu de Constantine. Molleton épais.',
    composition: '100% Coton Bouclé Lourd (360 GSM).',
    prix: 5900,
    enSolde: false,
    nouveau: true,
    meilleureVente: true,
    categorie: 'homme',
    imagePrincipale: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=600&auto=format&fit=crop',
    tailles: ['S', 'M', 'L', 'XL'],
    couleurs: [
      { nom: 'Gris Anthracite', code: '#374151' },
      { nom: 'Blanc Ivoire', code: '#FFFFF0' }
    ],
    stock: 22,
    wilayasExclusives: false
  },
  {
    id: 11,
    nom: 'Jogging Oversize "Comfort Dzair"',
    description: 'Pantalon de jogging oversize super confortable assorti avec cordon de serrage intérieur et poches latérales profondes cachées. Finitions bords-côtes.',
    composition: '75% Coton, 25% Polyester.',
    prix: 4500,
    prixSolde: 3800,
    enSolde: true,
    nouveau: false,
    meilleureVente: false,
    categorie: 'homme',
    imagePrincipale: 'https://images.unsplash.com/photo-1551854838-212c50b4c184?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=600&auto=format&fit=crop',
    tailles: ['S', 'M', 'L', 'XL'],
    couleurs: [
      { nom: 'Noir Profond', code: '#0A0A0A' },
      { nom: 'Gris Sport', code: '#D1D5DB' }
    ],
    stock: 30,
    wilayasExclusives: false
  },
  {
    id: 12,
    nom: 'Hoodie Oversize "Sidi M\'Cid" Femme',
    description: 'Sweat à capuche oversize pour femme avec graphisme délicat représentant l\'art architectural. Coupe longue confortable.',
    composition: '80% Coton Premium, 20% Polyester Molletonné.',
    prix: 6200,
    enSolde: false,
    nouveau: true,
    meilleureVente: false,
    categorie: 'femme',
    imagePrincipale: 'https://images.unsplash.com/photo-1564557173470-7c9722d053ae?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
    tailles: ['S', 'M', 'L', 'XL'],
    couleurs: [
      { nom: 'Violet Lavande', code: '#E9D5FF' },
      { nom: 'Vert Sauge', code: '#A7F3D0' }
    ],
    stock: 14,
    wilayasExclusives: false
  },
  {
    id: 13,
    nom: 'Short Mesh "Basketball Algérie"',
    description: 'Short en mesh double épaisseur respirant avec taille élastique, cordons de serrage à embouts métalliques et logos rétro brodés sur la jambe.',
    composition: '100% Polyester Mesh respirant premium.',
    prix: 3400,
    enSolde: false,
    nouveau: true,
    meilleureVente: true,
    categorie: 'homme',
    imagePrincipale: 'https://images.unsplash.com/photo-1506781298534-4a908752c1e7?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1515444744559-7be63e1600de?q=80&w=600&auto=format&fit=crop',
    tailles: ['S', 'M', 'L', 'XL'],
    couleurs: [
      { nom: 'Noir / Blanc', code: '#111827' },
      { nom: 'Vert / Blanc', code: '#059669' }
    ],
    stock: 20,
    wilayasExclusives: false
  },
  {
    id: 14,
    nom: 'Bob Reversible "Nomad Heritage"',
    description: 'Bob streetwear réversible. Un côté noir uni avec petite étiquette tissée, un côté motif géométrique berbère traditionnel stylisé.',
    composition: '100% Coton Canvas résistant.',
    prix: 2800,
    prixSolde: 2200,
    enSolde: true,
    nouveau: false,
    meilleureVente: false,
    categorie: 'accessoires',
    imagePrincipale: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1611085583191-a3b1a1a27d81?q=80&w=600&auto=format&fit=crop',
    tailles: ['Taille Unique'],
    couleurs: [
      { nom: 'Multicolore / Noir', code: '#2D3748' }
    ],
    stock: 12,
    wilayasExclusives: false
  },
  {
    id: 15,
    nom: 'Chaussettes "Dzair Sport" (Lot de 3)',
    description: 'Lot de 3 paires de chaussettes de sport mi-mollet en coton bouclette très épais. Bandes dorées et logo tricoté pour un style sportswear rétro.',
    composition: '85% Coton, 12% Polyester, 3% Élasthanne.',
    prix: 1500,
    enSolde: false,
    nouveau: false,
    meilleureVente: true,
    categorie: 'accessoires',
    imagePrincipale: 'https://images.unsplash.com/photo-1582966772680-860e372bb558?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop',
    tailles: ['36-40', '41-46'],
    couleurs: [
      { nom: 'Blanc / Or', code: '#FFFFFF' },
      { nom: 'Noir / Or', code: '#0A0A0A' }
    ],
    stock: 50,
    wilayasExclusives: false
  },
  {
    id: 16,
    nom: 'Veste Coupe-Vent "Sirocco" Techwear',
    description: 'Veste coupe-vent imperméable légère avec capuche ajustable, poignets élastiques et zips thermo-collés étanches. Graphisme rétro inspiré du vent Sirocco.',
    composition: '100% Nylon Ripstop avec traitement déperlant DWR.',
    prix: 7800,
    enSolde: false,
    nouveau: true,
    meilleureVente: false,
    categorie: 'homme',
    imagePrincipale: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1604644401890-0bd678c83788?q=80&w=600&auto=format&fit=crop',
    tailles: ['S', 'M', 'L', 'XL'],
    couleurs: [
      { nom: 'Gris Lune', code: '#4B5563' },
      { nom: 'Jaune Sable', code: '#D97706' }
    ],
    stock: 10,
    wilayasExclusives: false
  },
  {
    id: 17,
    nom: 'T-Shirt Oversize Femme "Dunes" Beige',
    description: 'T-shirt coupe boxy ultra décontracté pour femme. Couleur sable naturelle avec typographie embossée ton sur ton.',
    composition: '100% Coton peigné bio (220 GSM).',
    prix: 2900,
    enSolde: false,
    nouveau: false,
    meilleureVente: true,
    categorie: 'femme',
    imagePrincipale: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=600&auto=format&fit=crop',
    tailles: ['XS', 'S', 'M', 'L'],
    couleurs: [
      { nom: 'Sable Désert', code: '#E5D3B3' },
      { nom: 'Blanc Cassé', code: '#F9F6EE' }
    ],
    stock: 18,
    wilayasExclusives: false
  },
  {
    id: 18,
    nom: 'Ensemble Molleton Kid "Mascara" Camel',
    description: 'Ensemble deux pièces assorti (sweat col rond et pantalon de jogging) pour enfant. Tissu ultra doux et souple, chaud et résistant.',
    composition: '80% Coton Bio, 20% Polyester recyclé.',
    prix: 5400,
    prixSolde: 4320,
    enSolde: true,
    nouveau: true,
    meilleureVente: false,
    categorie: 'enfant',
    imagePrincipale: 'https://images.unsplash.com/photo-1611428813653-aa606c998586?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop',
    tailles: ['4 ans', '6 ans', '8 ans', '10 ans'],
    couleurs: [
      { nom: 'Camel', code: '#B45309' },
      { nom: 'Vert Bouteille', code: '#065F46' }
    ],
    stock: 12,
    wilayasExclusives: false
  },
  {
    id: 19,
    nom: 'Veste Bomber Satin "Mouradia" Bomber',
    description: 'Veste de style universitaire américain revisitée. Tissu satiné noir et broderies haut de gamme au dos représentant des branches d\'olivier dorées.',
    composition: 'Extérieur 100% Satin de Polyester, Doublure matelassée.',
    prix: 9500,
    enSolde: false,
    nouveau: true,
    meilleureVente: true,
    categorie: 'homme',
    imagePrincipale: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=600&auto=format&fit=crop',
    tailles: ['M', 'L', 'XL', 'XXL'],
    couleurs: [
      { nom: 'Noir / Or', code: '#0A0A0A' }
    ],
    stock: 7,
    wilayasExclusives: false
  },
  {
    id: 20,
    nom: 'Bonnet Tricoté "Chréa" Côtelé',
    description: 'Bonnet classique en maille côtelée pour l\'hiver. Logo carré tissé à l\'avant. Ultra isolant pour les sorties à la neige en Kabylie ou à Chréa.',
    composition: '100% Acrylique Soft-touch double couche.',
    prix: 2000,
    prixSolde: 1600,
    enSolde: true,
    nouveau: false,
    meilleureVente: false,
    categorie: 'accessoires',
    imagePrincipale: 'https://images.unsplash.com/photo-1576871337622-b9aef4c17ab9?q=80&w=600&auto=format&fit=crop',
    imageSecondaire: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop',
    tailles: ['Taille Unique'],
    couleurs: [
      { nom: 'Noir', code: '#000000' },
      { nom: 'Moutarde', code: '#CA8A04' }
    ],
    stock: 35,
    wilayasExclusives: false
  }
];

export const WILAYAS = [
  { code: '01', nom: 'Adrar', tarifAdom: 1200, tarifRelais: 800 },
  { code: '02', nom: 'Chlef', tarifAdom: 600, tarifRelais: 400 },
  { code: '03', nom: 'Laghouat', tarifAdom: 800, tarifRelais: 500 },
  { code: '04', nom: 'Oum El Bouaghi', tarifAdom: 700, tarifRelais: 450 },
  { code: '05', nom: 'Batna', tarifAdom: 700, tarifRelais: 450 },
  { code: '06', nom: 'Béjaïa', tarifAdom: 650, tarifRelais: 400 },
  { code: '07', nom: 'Biskra', tarifAdom: 800, tarifRelais: 500 },
  { code: '08', nom: 'Béchar', tarifAdom: 1000, tarifRelais: 700 },
  { code: '09', nom: 'Blida', tarifAdom: 500, tarifRelais: 300 },
  { code: '10', nom: 'Bouira', tarifAdom: 600, tarifRelais: 350 },
  { code: '11', nom: 'Tamanrasset', tarifAdom: 1500, tarifRelais: 1000 },
  { code: '12', nom: 'Tébessa', tarifAdom: 750, tarifRelais: 500 },
  { code: '13', nom: 'Tlemcen', tarifAdom: 700, tarifRelais: 450 },
  { code: '14', nom: 'Tiaret', tarifAdom: 700, tarifRelais: 450 },
  { code: '15', nom: 'Tizi Ouzou', tarifAdom: 600, tarifRelais: 350 },
  { code: '16', nom: 'Alger', tarifAdom: 400, tarifRelais: 200 },
  { code: '17', nom: 'Djelfa', tarifAdom: 750, tarifRelais: 500 },
  { code: '18', nom: 'Jijel', tarifAdom: 650, tarifRelais: 400 },
  { code: '19', nom: 'Sétif', tarifAdom: 650, tarifRelais: 400 },
  { code: '20', nom: 'Saïda', tarifAdom: 750, tarifRelais: 500 },
  { code: '21', nom: 'Skikda', tarifAdom: 650, tarifRelais: 400 },
  { code: '22', nom: 'Sidi Bel Abbès', tarifAdom: 700, tarifRelais: 450 },
  { code: '23', nom: 'Annaba', tarifAdom: 650, tarifRelais: 400 },
  { code: '24', nom: 'Guelma', tarifAdom: 700, tarifRelais: 450 },
  { code: '25', nom: 'Constantine', tarifAdom: 650, tarifRelais: 400 },
  { code: '26', nom: 'Médéa', tarifAdom: 600, tarifRelais: 350 },
  { code: '27', nom: 'Mostaganem', tarifAdom: 650, tarifRelais: 400 },
  { code: '28', nom: 'M\'Sila', tarifAdom: 700, tarifRelais: 450 },
  { code: '29', nom: 'Mascara', tarifAdom: 700, tarifRelais: 450 },
  { code: '30', nom: 'Ouargla', tarifAdom: 900, tarifRelais: 600 },
  { code: '31', nom: 'Oran', tarifAdom: 600, tarifRelais: 350 },
  { code: '32', nom: 'El Bayadh', tarifAdom: 850, tarifRelais: 550 },
  { code: '33', nom: 'Illizi', tarifAdom: 1500, tarifRelais: 1000 },
  { code: '34', nom: 'Bordj Bou Arreridj', tarifAdom: 600, tarifRelais: 350 },
  { code: '35', nom: 'Boumerdès', tarifAdom: 500, tarifRelais: 300 },
  { code: '36', nom: 'El Tarf', tarifAdom: 700, tarifRelais: 450 },
  { code: '37', nom: 'Tindouf', tarifAdom: 1500, tarifRelais: 1000 },
  { code: '38', nom: 'Tissemsilt', tarifAdom: 700, tarifRelais: 450 },
  { code: '39', nom: 'El Oued', tarifAdom: 850, tarifRelais: 550 },
  { code: '40', nom: 'Khenchela', tarifAdom: 700, tarifRelais: 450 },
  { code: '41', nom: 'Souk Ahras', tarifAdom: 750, tarifRelais: 500 },
  { code: '42', nom: 'Tipaza', tarifAdom: 500, tarifRelais: 300 },
  { code: '43', nom: 'Mila', tarifAdom: 650, tarifRelais: 400 },
  { code: '44', nom: 'Aïn Defla', tarifAdom: 600, tarifRelais: 350 },
  { code: '45', nom: 'Naâma', tarifAdom: 850, tarifRelais: 550 },
  { code: '46', nom: 'Aïn Témouchent', tarifAdom: 700, tarifRelais: 450 },
  { code: '47', nom: 'Ghardaïa', tarifAdom: 850, tarifRelais: 550 },
  { code: '48', nom: 'Relizane', tarifAdom: 650, tarifRelais: 400 },
  { code: '49', nom: 'El M\'Ghair', tarifAdom: 900, tarifRelais: 600 },
  { code: '50', nom: 'El Meniaa', tarifAdom: 900, tarifRelais: 600 },
  { code: '51', nom: 'Ouled Djellal', tarifAdom: 800, tarifRelais: 500 },
  { code: '52', nom: 'Bordj Baji Mokhtar', tarifAdom: 1600, tarifRelais: 1100 },
  { code: '53', nom: 'Béni Abbès', tarifAdom: 1100, tarifRelais: 750 },
  { code: '54', nom: 'Timimoun', tarifAdom: 1100, tarifRelais: 750 },
  { code: '55', nom: 'Touggourt', tarifAdom: 900, tarifRelais: 600 },
  { code: '56', nom: 'Djanet', tarifAdom: 1600, tarifRelais: 1100 },
  { code: '57', nom: 'In Salah', tarifAdom: 1200, tarifRelais: 800 },
  { code: '58', nom: 'In Guezzam', tarifAdom: 1700, tarifRelais: 1200 }
];