// Carta de Vieja Mala. Precios tomados de su carta en Fudo (menu.fu.do/viejamala) el 15/12/2026.
// casa: true marca los platos con el sello "De la casa".
window.CARTA = [
  {
    id: "picotear", nombre: "Para picotear", frase: "“Picá algo, que te veo flaco.”",
    items: [
      { n: "Empanadita de la vieja", p: 3000, d: "De carne." },
      { n: "Tortillas eran las de antes", p: 14500, d: "De papas, con queso, chimichurri y cherry confitado." },
      { n: "Provoleta parlanchina", p: 16000, d: "A la plancha." },
      { n: "Tablita vieja hipócrita", p: 28900 },
      { n: "Langostinos de la vieja", p: 26000 },
      { n: "Ensalada", p: 8000 },
    ],
  },
  {
    id: "lomitos", nombre: "Lomitos de la vieja",
    items: [
      { n: "Lomo cocorito", p: 24000 },
      { n: "Lomo pendenciero", p: 29900 },
      { n: "Lomo Vieja Mala", p: 32000, casa: true },
      { n: "Sánguche de milanga Vieja Mala", p: 21000 },
    ],
  },
  {
    id: "milas", nombre: "Milas recargadas", frase: "“La milanesa se come con la mano, no me importa lo que digan.”",
    items: [
      { n: "Milanga muy cristiana", p: 19000 },
      { n: "Milanga Dios te oiga 3 quesos", p: 21000 },
      { n: "Milanga Napo Vieja Mala", p: 23000, d: "Napolitana con pesto de albahaca.", casa: true },
    ],
  },
  {
    id: "carnes", nombre: "Carnes de la vieja",
    items: [
      { n: "Banderitas de la Vieja", p: 36000 },
      { n: "Bife de lomo", alias: "Churrasco del comisario", p: 37000 },
      { n: "Matambrito de cerdo “El matón”", p: 30000 },
      { n: "Entraña “La curandera”", p: 41000, d: "A la plancha." },
      { n: "La Costeleta “¡Qué tupé!”", p: 35000, casa: true },
    ],
  },
  {
    id: "pastas", nombre: "Pastas de la vieja", frase: "“Acá el plato vuelve limpio o no vuelve.”",
    items: [
      { n: "Tallarines del berrinche", p: 12900, casa: true },
      { n: "Sorrentinos", p: 23000 },
      { n: "Canelones “Limpiame el plato”", p: 22000, casa: true },
      { n: "Ñoquis “Fortunato”", p: 14000 },
    ],
    sub: [
      { nombre: "Salsas", items: [
        { n: "Fileto, mixta o blanca", p: 4000 },
        { n: "Pollo y panceta", p: 10000 },
        { n: "Estofado", p: 12000 },
        { n: "De langostinos", p: 14000 },
      ]},
    ],
  },
  {
    id: "pizzas", nombre: "Las pizzas de la vieja",
    items: [
      { n: "Pizza Muzza trepadora", p: 18000 },
      { n: "Pizza Vieja Mala", alias: "3 quesos", p: 20000, casa: true },
      { n: "Pizza Especial envidiosa", p: 22000 },
    ],
  },
  {
    id: "papas", nombre: "Papas de la discordia",
    items: [
      { n: "Papas bochincheras", p: 10000 },
      { n: "Papas pizpiretas", p: 8000 },
      { n: "Papas Vieja Mala", p: 14000, casa: true },
    ],
  },
  {
    id: "nietos", nombre: "Para los nietos", frase: "“A los nietos se los malcría. Es la ley.”",
    items: [
      { n: "Menú infantil", p: 14000 },
    ],
  },
  {
    id: "postres", nombre: "Postres de la vieja", frase: "“¿Cómo que no hay lugar para el postre?”",
    items: [
      { n: "Panqueque camorrero", p: 9000, d: "A la chapa, con azúcar quemada y helado." },
      { n: "Copa helada", alias: "Caprichos de nieto", p: 11000 },
      { n: "Don Pedro", p: 12000 },
      { n: "Flan morrudito", p: 8000, d: "Con dulce de leche." },
      { n: "Vigilante", alias: "El nono está feliz", p: 7000, d: "Quesos con dulce de membrillo, de batata y de alcayota." },
    ],
  },
  {
    id: "bebidas", nombre: "Bebidas",
    sub: [
      { nombre: "Gaseosas y aguas", items: [
        { n: "Gaseosa chica", p: 4500 },
        { n: "Gaseosa familiar 1250cc", p: 8900 },
        { n: "Agua saborizada 500cc", p: 4500 },
        { n: "Agua mineral 500cc", p: 4500 },
        { n: "Soda", p: 4200 },
      ]},
      { nombre: "Cervezas", items: [
        { n: "Andes Origen 1000cc", p: 8900 },
        { n: "Andes Origen lata 473cc", p: 5800 },
        { n: "Stella Artois 1000cc", p: 11000 },
        { n: "Stella Artois 473cc", p: 7000 },
        { n: "Corona 710cc", p: 9900 },
        { n: "Corona 330cc", p: 7000 },
        { n: "Corona 330cc sin alcohol", p: 6000 },
      ]},
      { nombre: "Aperitivos de la vieja", items: [
        { n: "“Vamo y vamo”", alias: "Fernet con Coca", p: 13000 },
        { n: "La Mari", alias: "Gin tonic", p: 12000 },
        { n: "Testigo falso", alias: "Aperol", p: 10200 },
        { n: "Pipí-cucú", alias: "Whisky", p: 12200 },
        { n: "Punguista", alias: "Campari", p: 8900 },
        { n: "Cachivache", alias: "Carpano", p: 7500 },
        { n: "“Fuqui-Fuqui”", alias: "Negroni", p: 8900 },
        { n: "Licor de la Vieja", p: 6800 },
        { n: "Mosquito dice la vieja", alias: "Mojito", p: 8900 },
        { n: "Copa de vino de la casa", alias: "Alma Mora", p: 6000 },
      ]},
    ],
  },
  {
    id: "vinos", nombre: "Vinos", frase: "“Un vinito no le hace mal a nadie. Dos, tampoco.”",
    items: [
      { n: "Vino de la Vieja 500cc", p: 9000, casa: true },
    ],
    sub: [
      { nombre: "Malbec", plegable: true, items: [
        { n: "Cordero con piel de lobo", p: 12000 },
        { n: "Perro Callejero blend", p: 16500 },
        { n: "Sapo de otro pozo", p: 27000 },
        { n: "Flintstone by Fuego Blanco", p: 30000 },
        { n: "Gran Cordero", p: 18000 },
        { n: "Alambrado", p: 14000 },
        { n: "Polígonos", p: 38500 },
        { n: "Zuccardi Q", p: 28000 },
        { n: "Los Cardos", p: 15000 },
        { n: "Doña Paula Estate", p: 21000 },
        { n: "Doña Paula SV El Alto", p: 31000 },
        { n: "Fond de Cave", p: 18000 },
        { n: "Trapiche Reserva", p: 19500 },
        { n: "Tomero", p: 24000 },
        { n: "Gran Tomero", p: 36000 },
        { n: "Selada Signature", p: 25000 },
        { n: "Selada Selección", p: 16000 },
      ]},
      { nombre: "Blend de tintas", plegable: true, items: [
        { n: "Pispi", p: 23000 },
        { n: "Sapo de otro pozo MS", p: 27000 },
        { n: "Mosquita Muerta", p: 24000 },
        { n: "Sapo de otro pozo", p: 29000 },
        { n: "Gran Alambrado MC", p: 24000 },
        { n: "Trapiche Medalla", p: 38000 },
      ]},
      { nombre: "Cabernet Franc", plegable: true, items: [
        { n: "Polígonos", p: 38500 },
        { n: "Doña Paula 1350", p: 36000 },
        { n: "Fond de Cave Reserva", p: 23000 },
        { n: "Tomero", p: 24000 },
        { n: "Killka", p: 18500 },
        { n: "Salentein Numina", p: 34000 },
      ]},
      { nombre: "Cabernet Sauvignon", plegable: true, items: [
        { n: "Cordero con piel de lobo", p: 12000 },
        { n: "Perro Callejero", p: 16500 },
      ]},
      { nombre: "Pinot Noir y Syrah", plegable: true, items: [
        { n: "Perro Callejero Pinot Noir", p: 16500 },
        { n: "Cordero con piel de lobo Syrah", p: 12000 },
      ]},
      { nombre: "Blancos", plegable: true, items: [
        { n: "Mosquita Muerta blend de blancas", p: 22000 },
        { n: "Perro Callejero Chardonnay", p: 16500 },
        { n: "Alambrado Chardonnay", p: 14000 },
        { n: "Zuccardi Q Chardonnay", p: 28000 },
        { n: "Perro Callejero Sauvignon Blanc", p: 16500 },
        { n: "Alambrado Sauvignon Blanc", p: 15500 },
        { n: "Santa Julia Chenin", p: 14500 },
        { n: "Cordero con piel de lobo dulce", p: 13000 },
      ]},
      { nombre: "Rosado y espumantes", plegable: true, items: [
        { n: "Cordero con piel de lobo rosé", p: 13000 },
        { n: "Richardi Extra Brut", p: 32000 },
        { n: "Richardi Zarella Dulce", p: 34000 },
      ]},
    ],
  },
];
