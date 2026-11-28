export type MenuItem = {
  name: string;
  price: string;
  description?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  intro?: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "tapas",
    title: "Tapas maison",
    intro: "À partager autour d’un verre.",
    items: [
      {
        name: "3 minis burgers & frites maison",
        price: "17 €",
        description: "Comté, brie & saint nectaire",
      },
      {
        name: "Planche irlandaise",
        price: "22 €",
        description:
          "Mini fish & chips, sauce tartare, mini welsh, saumon fumé & frites maison",
      },
      {
        name: "Planche saint-jacques snackées",
        price: "24 €",
        description:
          "4 pièces, crème de champignons & écrasé de pommes de terre à la truffe",
      },
      {
        name: "Planche croquetas XXL",
        price: "22 €",
        description:
          "25 pièces : onion rings, croquetas brie, croquetas camembert, croquetas chèvre & mozza sticks",
      },
      {
        name: "Planche de charcuterie",
        price: "16 €",
        description:
          "Jambon de Parme, rillette poulet curry, rosette & jambon blanc",
      },
      {
        name: "Planche de fromage",
        price: "17 €",
        description: "Brie, comté, tomme, chèvre & saint nectaire",
      },
      {
        name: "Planche mixte XXL",
        price: "23 €",
        description: "Assortiment de charcuteries & de fromages",
      },
      {
        name: "Burrata bar",
        price: "10,90 €",
        description: "Burrata 120 g à la truffe & tartare de tomates",
      },
      {
        name: "Camembert entier rôti au four",
        price: "14 €",
        description: "Pain grillé & pommes de terre grenailles",
      },
      {
        name: "Camembert rôti accompagné de charcuterie",
        price: "16,90 €",
        description: "Pain grillé & pommes de terre grenailles",
      },
      {
        name: "Gambas marinées gingembre & citron vert",
        price: "15 €",
        description: "5 pièces",
      },
    ],
  },

  {
    id: "plats",
    title: "Plats du jour",
    intro: "Les propositions du chef.",
    items: [
      {
        name: "Burger raclette, frites maison",
        price: "12,20 €",
        description:
          "Buns, steak haché 150 g, tomate, sauce burger, fromage à raclette & pickles",
      },
      {
        name: "Dos de merlu",
        price: "12,20 €",
        description: "Sauce petits légumes & riz pilaf",
      },
    ],
  },

  {
    id: "desserts",
    title: "Dessert du jour",
    items: [
      {
        name: "Mousse au chocolat maison",
        price: "6 €",
      },
    ],
  },

  {
    id: "formule",
    title: "Formule",
    items: [
      {
        name: "Plat du jour + dessert du jour",
        price: "17 €",
      },
    ],
  },

  {
    id: "cafeterie",
    title: "Caféterie",
    items: [
      { name: "Café expresso", price: "2 €" },
      { name: "Café allongé", price: "2,20 €" },
      { name: "Décaféiné", price: "2,20 €" },
      { name: "Café noisette", price: "2,20 €" },
      { name: "Café crème", price: "3,60 €" },
      { name: "Double café", price: "3,80 €" },
      { name: "Cappuccino", price: "4,90 €" },
      { name: "Café viennois", price: "4,30 €" },
      { name: "Chocolat chaud", price: "4 €" },
      { name: "Chocolat viennois", price: "4,60 €" },
      { name: "Thé", price: "3,90 €" },
      { name: "Infusion", price: "3,90 €" },
    ],
  },

  {
    id: "whiskies",
    title: "Whiskies & spiritueux",
    intro: "4 cl",
    items: [
      { name: "Ballantine’s", price: "7 €" },
      { name: "Jameson", price: "7,30 €" },
      { name: "Jack Daniel’s N°7 Tennessee", price: "7,90 €" },
      { name: "Jack Daniel’s Tennessee Honey", price: "7,90 €" },
      { name: "Jack Daniel’s Tennessee Apple", price: "7,90 €" },
      { name: "Jack Daniel’s Tennessee Fire", price: "7,90 €" },
      { name: "Lagavulin 16 ans", price: "13 €" },
      { name: "Woodford Reserve", price: "12 €" },
      { name: "Duke Bourbon", price: "14 €" },
      { name: "Chivas Regal Pure Malt 12 ans", price: "9,80 €" },
      { name: "Cardhu", price: "10,20 €" },
      { name: "Vodka Wyborowa", price: "7 €" },
      { name: "Vodka Belvedere", price: "9,50 €" },
      { name: "Gin Beefeater", price: "7,20 €" },
      { name: "Gin Bombay Sapphire", price: "8 €" },
      { name: "Gin Malfy Arancia", price: "8,50 €" },
      { name: "Tequila Olmeca", price: "7,20 €" },
      { name: "Jägermeister", price: "7 €" },
    ],
  },

  {
    id: "rhums",
    title: "La rhumerie",
    intro: "4 cl",
    items: [
      { name: "Havana Club 3 ans", price: "7 €" },
      { name: "Havana Club Especial", price: "7,50 €" },
      { name: "Havana 7 ans", price: "8,20 €" },
      { name: "Gouverneur Rhum Français XO", price: "12 €" },
      { name: "Canerock", price: "11 €" },
      { name: "Ron Diplomatico", price: "9,90 €" },
      { name: "Rhum La Hechicera", price: "10,90 €" },
      { name: "Rhum Bumbu", price: "12 €" },
      { name: "Don Papa", price: "10,50 €" },
      { name: "Rhum Zacapa 23 ans", price: "14 €" },
      { name: "Ron Kraken", price: "8,60 €" },
    ],
  },

  {
    id: "shooters",
    title: "Shooters",
    items: [
      {
        name: "Madeleine",
        price: "4,50 €",
        description:
          "Triple sec, amaretto, jus d’ananas, sirop de vanille",
      },
      {
        name: "Chuck Norris",
        price: "4,50 €",
        description:
          "Vodka, sirop de grenadine, goutte de Tabasco",
      },
      {
        name: "Péché mignon",
        price: "4,50 €",
        description:
          "Rhum blanc, sirop de pêche, jus de citron vert, velours framboise",
      },
      {
        name: "Blue Kamikaze",
        price: "4,50 €",
        description: "Vodka, curaçao bleu",
      },
      {
        name: "Orgasm",
        price: "4,50 €",
        description: "Bailey’s, Get 27",
      },
      {
        name: "B52",
        price: "4,50 €",
        description: "Kahlua, Bailey’s, Cointreau",
      },
      {
        name: "Kiss Cool",
        price: "4,50 €",
        description: "Vodka, Get 27",
      },
      {
        name: "Le mètre",
        price: "40 €",
      },
    ],
  },

  {
    id: "mojitos",
    title: "Les mojitos",
    items: [
      {
        name: "Mojito",
        price: "9,50 €",
        description:
          "Rhum Havana 3 ans, citron vert, cassonade, menthe, Perrier, Angostura",
      },
      {
        name: "Christmas Mojito",
        price: "11 €",
        description:
          "Rhum Havana 3 ans, citron vert, sirop de pain d’épice, menthe & jus de cranberry",
      },
      {
        name: "Mojito fraise",
        price: "9,70 €",
        description:
          "Rhum Havana 3 ans, citron vert, velours fraise, menthe & Perrier",
      },
      {
        name: "Mojito framboise",
        price: "9,70 €",
        description:
          "Rhum Havana 3 ans, citron vert, velours framboise, menthe & Perrier",
      },
      {
        name: "Mojito passion",
        price: "9,70 €",
        description:
          "Rhum Havana 3 ans, citron vert, velours passion",
      },
      {
        name: "Mojito Royal",
        price: "10,20 €",
        description:
          "Rhum Havana 3 ans, citron vert, cassonade, menthe & champagne",
      },
    ],
  },

  {
    id: "spritz",
    title: "Nos spritz",
    items: [
      {
        name: "Le classique",
        price: "8,90 €",
        description: "Cinzano Aperitivo, prosecco, Perrier",
      },
      {
        name: "Campari Spritz",
        price: "9,30 €",
        description: "Campari, prosecco, Perrier",
      },
      {
        name: "Premium Saint-Germain Spritz",
        price: "10,90 €",
        description: "Liqueur Saint-Germain, prosecco, Perrier",
      },
    ],
  },

  {
    id: "cocktails",
    title: "Cocktails classiques",
    items: [
      {
        name: "Aviation",
        price: "9,80 €",
        description:
          "Gin Bombay Sapphire, liqueur de cerise, jus de citron & sirop de violette",
      },
      {
        name: "Caïpirinha",
        price: "8,90 €",
        description: "Cachaça Janeiro, citron vert, cassonade",
      },
      {
        name: "Cuba Libre",
        price: "9,60 €",
        description:
          "Rhum Havana Club Especial, Coca-Cola, citron vert, Angostura",
      },
      {
        name: "Espresso Martini",
        price: "9,60 €",
        description:
          "Vodka Wyborowa, liqueur de café, sirop de vanille & espresso",
      },
      {
        name: "Long Island",
        price: "11 €",
        description:
          "Vodka, gin Bombay Sapphire, tequila Olmeca, rhum blanc, triple sec, citron & Coca-Cola",
      },
      {
        name: "Maï Taï",
        price: "9,80 €",
        description:
          "Rhum blanc agricole, rhum ambré agricole, triple sec, citron & sirop d’orgeat",
      },
      {
        name: "Margarita",
        price: "8,90 €",
        description:
          "Tequila Olmeca, triple sec & jus de citron",
      },
      {
        name: "Old Fashioned",
        price: "9,60 €",
        description:
          "Bourbon, sucre & bitter orange",
      },
      {
        name: "Pina Colada",
        price: "9,60 €",
        description:
          "Rhum blanc agricole, lait de coco, purée de coco, jus d’ananas & sirop de vanille",
      },
      {
        name: "Ti-Punch",
        price: "8,60 €",
        description:
          "Rhum blanc agricole, citron vert & cassonade",
      },
    ],
  },

  {
    id: "sours",
    title: "Les sour",
    items: [
      {
        name: "Whisky Sour",
        price: "8,90 €",
        description: "Scotch whisky, sirop de sucre de canne & jus de citron",
      },
      {
        name: "Gin Sour",
        price: "8,90 €",
        description: "Gin Beefeater, sirop de sucre de canne & jus de citron",
      },
      {
        name: "Tequila Sour",
        price: "8,90 €",
        description: "Tequila Olmeca, sirop de sucre de canne & jus de citron",
      },
      {
        name: "Amaretto Sour",
        price: "8,90 €",
        description: "Amaretto, sirop de sucre de canne & jus de citron",
      },
    ],
  },

  {
    id: "mules",
    title: "Les mules",
    items: [
      {
        name: "Moscow Mule",
        price: "8,90 €",
        description: "Vodka Wyborowa, ginger beer & citron vert",
      },
      {
        name: "Jamaïcan Mule",
        price: "8,90 €",
        description: "Rhum ambré agricole, ginger beer & citron vert",
      },
      {
        name: "London Mule",
        price: "8,90 €",
        description: "Gin Beefeater, ginger beer & citron vert",
      },
      {
        name: "Irish Mule",
        price: "8,90 €",
        description: "Whiskey Jameson, ginger beer & citron vert",
      },
      {
        name: "Mexican Mule",
        price: "8,90 €",
        description: "Tequila Olmeca, ginger beer & citron vert",
      },
    ],
  },

  {
    id: "signature",
    title: "Cocktails signature",
    items: [
      {
        name: "Les Maldives",
        price: "9,80 €",
        description:
          "Soho, Malibu, orange, ananas, citron vert & grenadine",
      },
      {
        name: "L’Estivale",
        price: "10 €",
        description:
          "Gin Beefeater, amaretto, sirop de melon, velours passion & pomme",
      },
      {
        name: "Le Bar à Thym",
        price: "10 €",
        description:
          "Vodka Wyborowa, vanille, thym & romarin, citron vert, framboise & cranberry",
      },
      {
        name: "Le Verger d’Antan",
        price: "10 €",
        description:
          "Rhum Havana 3 ans, Jack Daniel’s Honey, sucre de canne, citron vert, poire & cannelle",
      },
      {
        name: "Jean’s 501",
        price: "10 €",
        description:
          "Gin Bombay Sapphire, amaretto, citron vert, mangue & falernum",
      },
      {
        name: "Spicy Mango",
        price: "10 €",
        description:
          "Tequila Olmeca piment, liqueur de mangue, sucre de canne, citron vert & sel agrumes",
      },
      {
        name: "Le Milky",
        price: "10 €",
        description:
          "Rhum blanc agricole, rhum ambré agricole, caramel, lait & citron vert",
      },
      {
        name: "Le Farfadet",
        price: "10 €",
        description:
          "Whisky Ballantine’s, liqueur d’abricot, citron vert, pomme & falernum",
      },
      {
        name: "Le Tequi Love",
        price: "10 €",
        description:
          "Tequila Olmeca, liqueur de pêche, citron vert, mangue & falernum",
      },
      {
        name: "Sunny Splash",
        price: "10 €",
        description:
          "Vodka Wyborowa, passion, ginger beer & sirop de basilic",
      },
    ],
  },

  {
    id: "premium",
    title: "Cocktails premium",
    items: [
      {
        name: "Roza Mi Amor",
        price: "12,90 €",
        description:
          "Gin Malfy Arancia, sirop de rose, Saint-Germain, fraise & prosecco",
      },
      {
        name: "Golden Fire",
        price: "12,90 €",
        description:
          "Gin Bombay Sapphire, Saint-Germain, bitter orange & thym fumé",
      },
      {
        name: "Smoky Zacapa",
        price: "15 €",
        description:
          "Rhum Zacapa, sirop de vanille, bitter orange & bitter chocolat",
      },
      {
        name: "Silver Cherry",
        price: "12,90 €",
        description:
          "Vodka Belvedere, liqueur de cerise, citron vert & thym-romarin",
      },
    ],
  },

  {
    id: "mocktails",
    title: "Mocktails sans alcool",
    items: [
      {
        name: "Virgin Mojito",
        price: "7,60 €",
        description: "Citron vert, cassonade, menthe & Perrier",
      },
      {
        name: "Virgin Fruity Mojito",
        price: "7,90 €",
        description: "Au choix : framboise, fraise, passion ou mangue",
      },
      {
        name: "Green Detox",
        price: "7,90 €",
        description: "Citron, kiwi, basilic, concombre & Perrier",
      },
      {
        name: "Virgin Colada",
        price: "8 €",
        description: "Coco, ananas, vanille & chantilly",
      },
      {
        name: "Le Paille en Queue",
        price: "7,90 €",
        description: "Ananas, mangue, vanille & passion",
      },
      {
        name: "Douceur du Verger",
        price: "7,90 €",
        description: "Cranberry, pomme, poire & vanille",
      },
      {
        name: "É’ My Style",
        price: "7,90 €",
        description: "Ananas, goyave, passion & menthe fraîche",
      },
    ],
  },

  {
    id: "digestifs",
    title: "Digestifs",
    intro: "4 cl",
    items: [
      { name: "Malibu", price: "7 €" },
      { name: "Soho", price: "7 €" },
      { name: "Calvados", price: "8 €" },
      { name: "Cognac", price: "8 €" },
      { name: "Bailey’s", price: "8 €" },
      { name: "Get 27 / Get 31", price: "7,50 €" },
    ],
  },
];