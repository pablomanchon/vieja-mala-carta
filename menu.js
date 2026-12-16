// Carta de Vieja Mala. Precios tomados de su carta en Fudo (menu.fu.do/viejamala) el 15/12/2026.
// d: detalle (de Fudo), g: guarnición. casa: true marca los platos con el sello "De la casa".
window.CARTA = [
  {
    id: "picotear", nombre: "Para picotear", frase: "“Picá algo, que te veo flaco.”",
    items: [
      { n: "Empanadita de la vieja", p: 3000, d: "De carne (la vieja sugiere abrir la empanada y cucharear con salsita fresca). De jamón y queso." },
      { n: "Tortillas eran las de antes", p: 14500, d: "Papas doradas a fuego lento y huevos de campo. Sale con queso, chimi y cherry confitado. (Si te gusta seca como suela de zapato, avisale a mi nieto)." },
      { n: "Provoleta parlanchina", p: 16000, d: "Provoleta crocante a la plancha con tomates confitados y un chorrito del famoso aceto balsámico dulce “lágrimas de cocodrilo”." },
      { n: "Tablita vieja hipócrita", p: 28900, d: "Para compartir: queso cáscara colorada, pedacitos de reggianito, roquefort, jamón crudo, salamín, mortadela, frutos secos, aceitunas, berenjenas en escabeche y chutney." },
      { n: "Langostinos de la vieja", p: 26000, d: "Langostinos al ajillo servidos en cazuela, con lluvia de perejil picado y aceite de pimentón y ajo." },
      { n: "Ensalada", p: 8000, d: "Mixta, de estación." },
    ],
  },
  {
    id: "lomitos", nombre: "Lomitos de la vieja",
    items: [
      { n: "Lomo cocorito", p: 24000, d: "Bifecito de lomo o pollo, queso, jamón, huevo, salsita de tomate de la huerta, lechuga y mayonesa casera." },
      { n: "Lomo pendenciero", p: 29900, d: "Bifecitos de lomo o pollo, queso provolone, jamón cocido, huevo, salsita de tomate de la huerta, lechuga y mayonesa casera." },
      { n: "Lomo Vieja Mala", p: 32000, d: "Doble bifecitos de lomo o pollo, queso, jamón, huevo, salsita de tomate de la huerta, lechuga y mayonesa casera.", casa: true },
      { n: "Sánguche de milanga Vieja Mala", p: 21000, d: "Sánguche de milanesa, jamón, queso, huevo, salsita de tomate de la huerta, lechuga y mayonesa casera." },
    ],
  },
  {
    id: "milas", nombre: "Milas recargadas", frase: "“La milanesa se come con la mano, no me importa lo que digan.”",
    items: [
      { n: "Milanga muy cristiana", p: 19000, d: "Milanesa de carne vacuna o pollo, limón quemado, salsa criolla de la vieja y lactonesa.", g: "Papas fritas, ensalada de estación o fideos con salsa cremosa de queso." },
      { n: "Milanga Dios te oiga 3 quesos", p: 21000, d: "Milanesa de ternera o pollo, con salsa 3 quesos, aceitunas y lluvia de verdeo.", g: "Papas fritas, ensalada de estación o fideos con salsa cremosa de queso." },
      { n: "Milanga Napo Vieja Mala", p: 23000, d: "Milanesa de ternera o pollo con salsa de tomate, mozzarella, jamón cocido, morrones y pesto de albahaca.", g: "Papas fritas, ensalada de estación o fideos con salsa cremosa de queso.", casa: true },
    ],
  },
  {
    id: "carnes", nombre: "Carnes de la vieja",
    items: [
      { n: "Banderitas de la Vieja", p: 36000, d: "Tiras finitas de asado de ternera hechas vuelta y vuelta a la plancha.", g: "Papas cuña o ensalada de estación." },
      { n: "Bife de lomo", alias: "Churrasco del comisario", p: 37000, d: "Churrasco de lomo veteado a la plancha de hierro con manteca de ajo.", g: "Papas cuña o ensalada de estación." },
      { n: "Matambrito de cerdo “El matón”", p: 30000, d: "Matambrito de cerdo dorado a la plancha con jugo de limón, pimienta y ají molido del bueno.", g: "Papas cuña o ensalada de estación." },
      { n: "Entraña “La curandera”", p: 41000, d: "Entraña a la plancha con un toque de limón y sal gruesa de romero.", g: "Papas cuña o ensalada de estación." },
      { n: "La Costeleta “¡Qué tupé!”", p: 35000, d: "Costeleta a la chapa embadurnada en un chimi casero que levanta hasta a los finados. Sale con dos huevos fritos.", g: "Papas cuña o ensalada de estación.", casa: true },
    ],
  },
  {
    id: "pastas", nombre: "Pastas de la vieja", frase: "“Acá el plato vuelve limpio o no vuelve.”",
    items: [
      { n: "Tallarines del berrinche", p: 12900, d: "Tallarines tradicionales al huevo o de espinaca.", casa: true },
      { n: "Sorrentinos", p: 23000, d: "Sorrentinos caseros de calabaza y muzzarella. Locura." },
      { n: "Canelones “Limpiame el plato”", p: 22000, d: "Pasta rellena artesanal de verdura.", casa: true },
      { n: "Ñoquis “Fortunato”", p: 14000, d: "Ñoquis de papa hechos a mano uno por uno." },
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
      { n: "Pizza Muzza trepadora", p: 18000, d: "Salsa de tomates naturales de la huerta y un doble colchón de muzzarella. Un toque de orégano." },
      { n: "Pizza Vieja Mala", alias: "3 quesos", p: 20000, d: "Para los que tienen el estómago fuerte. Una bomba de sabor con queso muzzarella, cuartirolo, provolone picante y un toque de roquefort.", casa: true },
      { n: "Pizza Especial envidiosa", p: 22000, d: "La especial, “con todo lo que le gusta al abuelo”. Muzzarella doble, jamón cocido y tiritas de morrón asadas al rescoldo, hechas por mí. Coronada con aceitunas verdes." },
    ],
  },
  {
    id: "papas", nombre: "Papas de la discordia",
    items: [
      { n: "Papas bochincheras", p: 10000, d: "Las papitas clásicas, cebolla caramelizada, cebollita de verdeo picada fina y huevos fritos." },
      { n: "Papas pizpiretas", p: 8000, d: "Las papitas clásicas, con pimentón casero de la vieja." },
      { n: "Papas Vieja Mala", p: 14000, d: "Las papitas clásicas, con cebolla caramelizada, huevos fritos y panceta crocante.", casa: true },
    ],
  },
  {
    id: "nietos", nombre: "Para los nietos", frase: "“A los nietos se los malcría. Es la ley.”",
    items: [
      { n: "Menú infantil", p: 14000, d: "Milanesa de pollo con papas fritas o ñoquis caseros con salsa mixta. Palito de frutilla o limón." },
    ],
  },
  {
    id: "postres", nombre: "Postres de la vieja", frase: "“¿Cómo que no hay lugar para el postre?”",
    items: [
      { n: "Panqueque camorrero", p: 9000, d: "Panqueque a la chapa con dulce de leche, azúcar quemada y una bocha helada de vainilla." },
      { n: "Copa helada", alias: "Caprichos de nieto", p: 11000, d: "Tres bochas de helado de crema a elección: chocolate, dulce de leche, vainilla, frutilla o limón." },
      { n: "Don Pedro", p: 12000, d: "Dos bochas generosas de helado de vainilla, dulce de alcayota en hebras, nueces picadas y un chorrito de whisky del bueno." },
      { n: "Flan morrudito", p: 8000, d: "Hecho a mano como se hacía antes con 12 huevos de campo, caramelo casero y dulce de leche." },
      { n: "Vigilante", alias: "El nono está feliz", p: 7000, d: "Clásico vigilante. 3 quesos: cuartirolo, sardo y muzzarella. 3 dulces: membrillo, batata y alcayota." },
    ],
  },
  {
    id: "bebidas", nombre: "Bebidas",
    sub: [
      { nombre: "Gaseosas y aguas", items: [
        { n: "Gaseosa chica", p: 4500, d: "Coca-Cola, Fanta, Sprite, Coca Zero (350cc). Sprite Zero, Schweppes Pomelo Zero (500cc)." },
        { n: "Gaseosa familiar 1250cc", p: 8900, d: "Coca-Cola, Fanta, Sprite, Coca Zero." },
        { n: "Agua saborizada 500cc", p: 4500, d: "Aquarius: pomelo, naranja, pera." },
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
        { n: "“Vamo y vamo”", alias: "Fernet con Coca", p: 13000, d: "Fernet Branca con Coca-Cola en un copón de 3/4 de litro." },
        { n: "La Mari", alias: "Gin tonic", p: 12000, d: "Gin, agua tónica, hielo, rodaja de limón, ramita de romero." },
        { n: "Testigo falso", alias: "Aperol", p: 10200, d: "Aperol, champagne, soda y rodaja de cítrico." },
        { n: "Pipí-cucú", alias: "Whisky", p: 12200, d: "Whisky escocés." },
        { n: "Punguista", alias: "Campari", p: 8900, d: "Campari, jugo de naranja o agua tónica, hielo y rodaja de cítrico." },
        { n: "Cachivache", alias: "Carpano", p: 7500, d: "Vermut rosso, chorro de soda y rodaja de cítrico." },
        { n: "“Fuqui-Fuqui”", alias: "Negroni", p: 8900, d: "Gin, vermut rosso, campari, hielo y cáscara de naranja." },
        { n: "Licor de la Vieja", p: 6800, d: "Licor de crema irlandesa de sabor descomunal." },
        { n: "Mosquito dice la vieja", alias: "Mojito", p: 8900, d: "Ron, hielo, un toque de limón, agua con gas, azúcar y menta." },
        { n: "Copa de vino de la casa", alias: "Alma Mora", p: 6000 },
      ]},
    ],
  },
  {
    id: "vinos", nombre: "Vinos", frase: "“Un vinito no le hace mal a nadie. Dos, tampoco.”",
    items: [
      { n: "Vino de la Vieja 500cc", p: 9000, d: "Podés tomarlo sodeado.", casa: true },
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
