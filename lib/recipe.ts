// The legendary loubia algérienne recipe — the core product of this app.
// Rich, authentic content displayed on the gated /recette page and teased on /.

export type Ingredient = {
  name: string;
  quantity: string;
  note?: string;
};

export type IngredientGroup = {
  category: string;
  emoji: string;
  items: Ingredient[];
};

export type RecipeStep = {
  number: number;
  title: string;
  description: string;
  duration?: string;
  tip?: string;
};

export type Recipe = {
  title: string;
  subtitle: string;
  region: string;
  story: string;
  prepTime: string;
  cookTime: string;
  totalTime: string;
  servings: string;
  difficulty: string;
  ingredientGroups: IngredientGroup[];
  steps: RecipeStep[];
  tips: string[];
  servingSuggestions: string[];
};

export const recipe: Recipe = {
  title: "Loubia Algérienne",
  subtitle: "Le ragoût de haricots blancs qui a traversé trois générations",
  region: "Algérois · Nord de l'Algérie",
  story:
    "Il y a des plats qui nourrissent le corps, et d'autres qui nourrissent l'âme. La loubia fait partie des deux. Chaque dimanche matin, la maison se remplissait de cette odeur de tomate confite, de cumin grillé et de haricots qui mijotent patiemment. Ma grand-mère disait toujours : « La loubia, c'est comme les vieux amis — plus tu la laisses mijoter, meilleure elle devient. » Cette recette, transmise de mère en fille, n'a jamais été écrite. Jusqu'à aujourd'hui. Préparez-la une fois, et elle deviendra, elle aussi, une tradition chez vous.",
  prepTime: "20 min",
  cookTime: "2 h 10",
  totalTime: "2 h 30",
  servings: "6 personnes",
  difficulty: "Facile",
  ingredientGroups: [
    {
      category: "Les haricots",
      emoji: "🫘",
      items: [
        { name: "Haricots blancs secs", quantity: "500 g", note: "type lingots, trempés 12 h" },
        { name: "Eau", quantity: "2,5 L" },
      ],
    },
    {
      category: "La viande",
      emoji: "🥩",
      items: [
        { name: "Épaule d'agneau", quantity: "500 g", note: "coupée en morceaux" },
        { name: "Os à moelle", quantity: "1", note: "optionnel, pour le goût" },
      ],
    },
    {
      category: "La base aromatique",
      emoji: "🧅",
      items: [
        { name: "Oignons", quantity: "2 gros", note: "finement émincés" },
        { name: "Ail", quantity: "6 gousses", note: "écrasé" },
        { name: "Concentré de tomate", quantity: "3 c. à soupe" },
        { name: "Tomates fraîches", quantity: "3", note: "ràpées" },
      ],
    },
    {
      category: "Les épices",
      emoji: "🌶️",
      items: [
        { name: "Paprika doux", quantity: "2 c. à soupe" },
        { name: "Cumin en poudre", quantity: "1 c. à soupe" },
        { name: "Ras el hanout", quantity: "1 c. à café" },
        { name: "Piment doux", quantity: "1 c. à café", note: "ou fort selon le goût" },
        { name: "Poivre noir", quantity: "1 c. à café" },
        { name: "Sel", quantity: "à volonté" },
      ],
    },
    {
      category: "La finition",
      emoji: "🌿",
      items: [
        { name: "Huile d'olive", quantity: "5 c. à soupe" },
        { name: "Coriandre fraîche", quantity: "1 bouquet", note: "ciselé" },
        { name: "Citron", quantity: "1", note: "pour servir" },
      ],
    },
  ],
  steps: [
    {
      number: 1,
      title: "Le trempage",
      description:
        "La veille, rincez les haricots blancs puis faites-les tremper dans un grand volume d'eau froide pendant au moins 12 heures. Les haricots vont gonfler et doubler de volume — prévoyez un grand récipient.",
      duration: "12 h",
      tip: "Changez l'eau une fois pendant le trempage pour faciliter la digestion.",
    },
    {
      number: 2,
      title: "La cuisson des haricots",
      description:
        "Égouttez les haricots trempés et placez-les dans une grande marmite avec 2,5 litres d'eau froide. Portez à ébullition. Une écume blanche va se former en surface : écumez-la soigneusement avec une écumoire. Baissez le feu et laissez mijoter à petits bouillons pendant 1 heure jusqu'à ce que les haricots soient tendres mais encore entiers.",
      duration: "1 h",
      tip: "Ne salez pas l'eau de cuisson des haricots : le sel durcit la peau et ralentit la cuisson.",
    },
    {
      number: 3,
      title: "La coloration de la viande",
      description:
        "Pendant que les haricots cuisent, faites chauffer 3 cuillères d'huile d'olive dans une cocotte. Faites dorer les morceaux d'agneau sur toutes les faces à feu vif. Ajoutez l'os à moelle si vous en utilisez. Cette étape développe les sucs et donne la profondeur de goût caractéristique de la loubia.",
      duration: "10 min",
    },
    {
      number: 4,
      title: "Le soffrito",
      description:
        "Ajoutez les oignons émincés dans la cocotte avec la viande. Faites-les suer 5 minutes jusqu'à translucidité. Ajoutez l'ail écrasé et laissez revenir 1 minute supplémentaire sans le brûler. Versez le concentré de tomate et les tomates râpées. Mélangez bien et laissez cuire 5 minutes : la tomate doit changer de couleur et perdre son acidité.",
      duration: "10 min",
      tip: "Le concentré de tomate doit « craquer » — c'est le moment où il libère toute sa saveur.",
    },
    {
      number: 5,
      title: "Le mariage des épices",
      description:
        "Saupoudrez le paprika, le cumin, le ras el hanout, le piment et le poivre noir sur la base de tomate. Grillez les épices 30 secondes en remuant : elles vont embaumer la cuisine. C'est cette toastage des épices qui distingue une loubia ordinaire d'une loubia inoubliable.",
      duration: "1 min",
    },
    {
      number: 6,
      title: "L'union",
      description:
        "Versez les haricots avec leur eau de cuisson dans la cocotte contenant la viande et les épices. Mélangez délicatement pour ne pas écraser les haricots. L'eau doit à peine couvrir le tout. Goûtez et ajustez le sel. Portez à ébullition puis baissez à feu doux.",
      duration: "2 min",
    },
    {
      number: 7,
      title: "Le long mijotage",
      description:
        "Couvrez la cocotte en laissant un léger passage pour la vapeur et laissez mijoter à feu très doux pendant 1 heure. Remuez délicatement toutes les 20 minutes en raclant le fond pour éviter que ça n'attache. La sauce va épaissir, les haricots vont s'imprégner des épices et la viande va devenir fondante. La loubia est prête quand la sauce est onctueuse et nappe la cuillère.",
      duration: "1 h",
      tip: "Si la sauce est trop liquide, retirez le couvercle les 15 dernières minutes pour faire réduire.",
    },
    {
      number: 8,
      title: "La finition",
      description:
        "Hors du feu, incorporez la coriandre fraîche ciselée et un filet d'huile d'olive cru. Le contraste entre la chaleur du ragoût et la fraîcheur de la coriandre est signature. Couvrez et laissez reposer 10 minutes : la loubia se révèle toujours meilleure après un court repos.",
      duration: "10 min",
      tip: "Comme ma grand-mère le disait : la loubia du lendemain est encore meilleure. N'hésitez pas à la préparer la veille.",
    },
  ],
  tips: [
    "Toujours faire tremper les haricots 12 heures minimum et changer l'eau une fois.",
    "Ne jamais saler l'eau de cuisson des haricots secs : cela durcit la peau.",
    "Griller les épices 30 secondes dans la matière grasse avant d'ajouter le liquide décuple leur arôme.",
    "La loubia est meilleure réchauffée — préparez-la la veille pour un repas du lendemain parfait.",
    "Pour une version végétarienne, remplacez l'agneau par des cubes de courge et ajoutez un carré de chocolat noir en fin de cuisson.",
    "L'os à moelle n'est pas obligatoire mais il transforme le bouillon. Essayez-le au moins une fois.",
  ],
  servingSuggestions: [
    "Servir bien chaud dans des bols creux, avec du pain maison pour saucer.",
    "Un filet de citron pressé au dernier moment réveille toutes les saveurs.",
    "Accompagner d'une salade de fenouil et orange pour la fraîcheur.",
    "Un thé à la menthe bien sucré pour clore le repas à l'algérienne.",
  ],
};

// Flat list of all ingredient names+quantities — used to pre-fill the shopping list.
export const allIngredients: { name: string; quantity: string }[] = recipe.ingredientGroups.flatMap(
  (g) => g.items.map((i) => ({ name: i.name, quantity: i.quantity }))
);
