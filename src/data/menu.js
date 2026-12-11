import aboutImg from '../assets/about-pitmaster.jpg'
import galFireImg from '../assets/gal-fire.jpg'
import galPieImg from '../assets/gal-pie.jpg'
import galDrinkImg from '../assets/gal-drink.jpg'
import galPlateImg from '../assets/gal-plate.jpg'
import galGrillImg from '../assets/gal-grill.jpg'
import galBrisketImg from '../assets/gal-brisket.jpg'
import brisketImg from '../assets/brisket-plate.jpg'
import ribsImg from '../assets/st-louis-ribs.jpg'
import pulledPorkImg from '../assets/pulled-pork-sandwich.jpg'
import smokedChickenImg from '../assets/smoked-chicken.jpg'
import smashBurgerImg from '../assets/smash-burger.jpg'
import baconBurgerImg from '../assets/bacon-cheeseburger.jpg'
import brisketBurgerImg from '../assets/brisket-burger.jpg'
import ribeyeImg from '../assets/ribeye-steak.jpg'
import salmonImg from '../assets/grilled-salmon.jpg'
import cfsImg from '../assets/chicken-fried-steak.jpg'
import macImg from '../assets/mac-cheese.jpg'
import friesImg from '../assets/loaded-fries.jpg'
import slawImg from '../assets/coleslaw.jpg'
import cornbreadImg from '../assets/cornbread.jpg'
import teaImg from '../assets/sweet-tea.jpg'
import lemonadeImg from '../assets/craft-lemonade.jpg'
import shakeImg from '../assets/vanilla-milkshake.jpg'
import pecanImg from '../assets/pecan-pie.jpg'
import cakeImg from '../assets/sheet-cake.jpg'
import puddingImg from '../assets/bread-pudding.jpg'
import dealFeastImg from '../assets/deal-feast.jpg'
import dealGameImg from '../assets/deal-gameday.jpg'
import dealTwoImg from '../assets/deal-two.jpg'

export const HERO_BG = galFireImg
export const ABOUT_IMG = aboutImg
export const RESERVE_PHOTO = galPlateImg

export const GALLERY = [
  { photo: galBrisketImg, caption: { en: 'Brisket, sliced to order', es: 'Brisket, cortado al momento' } },
  { photo: galFireImg, caption: { en: 'Post-oak fire, 4 AM every day', es: 'Fuego de roble, 4 AM cada día' } },
  { photo: galPlateImg, caption: { en: 'The pit plate — a little of everything', es: 'El plato del horno — un poco de todo' } },
  { photo: galGrillImg, caption: { en: 'Straight off the pit', es: 'Directo del horno' } },
  { photo: galPieImg, caption: { en: 'Dutch apple pie, baked in-house', es: 'Pastel de manzana, horneado en casa' } },
  { photo: galDrinkImg, caption: { en: 'Shakes & sweet tea, ice cold', es: 'Malteadas y té dulce, bien fríos' } },
]

// spice: 0 = no spice, 1 = mild, 2 = medium, 3 = hot
export const MENU = [
  {
    id: 'brisket-plate', category: 'bbq', price: 18.95, photo: brisketImg,
    badge: 'bestseller', spice: 2,
    name: { en: 'Smoked Brisket Plate', es: 'Plato de Brisket Ahumado' },
    desc: { en: '12-hour oak-smoked brisket, sliced to order, with pickles & onions.', es: 'Brisket ahumado 12 horas con roble, cortado al momento, con pepinillos y cebolla.' },
  },
  {
    id: 'st-louis-ribs', category: 'bbq', price: 19.95, photo: ribsImg,
    badge: 'chef', spice: 2,
    name: { en: 'St. Louis Ribs (Half Rack)', es: 'Costillas St. Louis (Media Ración)' },
    desc: { en: 'Fall-off-the-bone ribs, glazed with our house BBQ sauce.', es: 'Costillas que se desprenden del hueso, glaseadas con nuestra salsa BBQ de la casa.' },
  },
  {
    id: 'pulled-pork', category: 'bbq', price: 12.95, photo: pulledPorkImg,
    badge: null, spice: 1,
    name: { en: 'Pulled Pork Sandwich', es: 'Sándwich de Cerdo Deshebrado' },
    desc: { en: 'Slow-smoked pork shoulder, piled on a toasted brioche bun.', es: 'Paleta de cerdo ahumada lentamente, en pan brioche tostado.' },
  },
  {
    id: 'smoked-chicken', category: 'bbq', price: 14.95, photo: smokedChickenImg,
    badge: null, spice: 2,
    name: { en: 'Smoked Half Chicken', es: 'Medio Pollo Ahumado' },
    desc: { en: 'Brined overnight, smoked over oak, finished with Alabama white sauce.', es: 'Marinado toda la noche, ahumado con roble, con salsa blanca de Alabama.' },
  },
  {
    id: 'smash-burger', category: 'burgers', price: 13.95, photo: smashBurgerImg,
    badge: 'bestseller', spice: 0,
    name: { en: 'Oak Smash Burger', es: 'Hamburguesa Oak Smash' },
    desc: { en: 'Double smashed patties, American cheese, pickles, house sauce.', es: 'Doble carne aplastada, queso americano, pepinillos y salsa de la casa.' },
  },
  {
    id: 'bacon-cheeseburger', category: 'burgers', price: 14.95, photo: baconBurgerImg,
    badge: null, spice: 0,
    name: { en: 'Bacon Cheeseburger', es: 'Hamburguesa con Tocino y Queso' },
    desc: { en: 'Smoky bacon, cheddar, lettuce, tomato and mayo on a potato bun.', es: 'Tocino ahumado, cheddar, lechuga, tomate y mayonesa en pan de papa.' },
  },
  {
    id: 'brisket-burger', category: 'burgers', price: 15.95, photo: brisketBurgerImg,
    badge: null, spice: 1,
    name: { en: 'Smoked Brisket Burger', es: 'Hamburguesa de Brisket Ahumado' },
    desc: { en: 'Sliced brisket, BBQ sauce and crispy onions on a toasted bun.', es: 'Brisket en rebanadas, salsa BBQ y cebolla crujiente en pan tostado.' },
  },
  {
    id: 'ribeye', category: 'steaks', price: 29.95, photo: ribeyeImg,
    badge: 'chef', spice: 0,
    name: { en: 'Ribeye Steak (12 oz)', es: 'Ribeye (12 oz)' },
    desc: { en: 'Grilled over oak coals, with garlic butter and grilled shrimp.', es: 'A la parrilla sobre brasas de roble, con mantequilla de ajo y camarones.' },
  },
  {
    id: 'grilled-salmon', category: 'steaks', price: 22.95, photo: salmonImg,
    badge: null, spice: 0,
    name: { en: 'Grilled Salmon', es: 'Salmón a la Parrilla' },
    desc: { en: 'Oak-grilled salmon fillet with green beans and lemon butter.', es: 'Filete de salmón a la parrilla con ejotes y mantequilla de limón.' },
  },
  {
    id: 'chicken-fried-steak', category: 'steaks', price: 16.95, photo: cfsImg,
    badge: null, spice: 0,
    name: { en: 'Chicken Fried Steak', es: 'Bistec Frito Estilo Texas' },
    desc: { en: 'Crispy breaded steak smothered in creamy country gravy, with corn.', es: 'Bistec empanizado y crujiente con salsa cremosa, acompañado de maíz.' },
  },
  {
    id: 'mac-cheese', category: 'sides', price: 6.95, photo: macImg,
    badge: null, spice: 0,
    name: { en: 'Mac & Cheese', es: 'Macarrones con Queso' },
    desc: { en: 'Baked with three cheeses and a golden crumb topping.', es: 'Horneados con tres quesos y cobertura dorada y crujiente.' },
  },
  {
    id: 'loaded-fries', category: 'sides', price: 7.95, photo: friesImg,
    badge: null, spice: 1,
    name: { en: 'Loaded Cheese Fries', es: 'Papas Fritas con Queso' },
    desc: { en: 'Crispy fries loaded with cheese sauce, bacon and green onions.', es: 'Papas crujientes con salsa de queso, tocino y cebollín.' },
  },
  {
    id: 'coleslaw', category: 'sides', price: 3.95, photo: slawImg,
    badge: null, spice: 0,
    name: { en: 'Coleslaw', es: 'Ensalada de Repollo' },
    desc: { en: 'Crisp cabbage and carrot slaw, made fresh every morning.', es: 'Repollo y zanahoria frescos, preparado cada mañana.' },
  },
  {
    id: 'cornbread', category: 'sides', price: 4.95, photo: cornbreadImg,
    badge: null, spice: 0,
    name: { en: 'Cornbread', es: 'Pan de Maíz' },
    desc: { en: 'Warm skillet cornbread with honey butter.', es: 'Pan de maíz tibio con mantequilla de miel.' },
  },
  {
    id: 'sweet-tea', category: 'drinks', price: 3.5, photo: teaImg,
    badge: null, spice: 0,
    name: { en: 'Sweet Tea', es: 'Té Dulce' },
    desc: { en: 'Classic Southern sweet tea, brewed fresh and served over ice.', es: 'Clásico té dulce del sur, recién hecho y servido con hielo.' },
  },
  {
    id: 'craft-lemonade', category: 'drinks', price: 4.5, photo: lemonadeImg,
    badge: null, spice: 0,
    name: { en: 'Craft Lemonade', es: 'Limonada Artesanal' },
    desc: { en: 'Fresh-squeezed lemons, mint and a touch of honey.', es: 'Limones recién exprimidos, menta y un toque de miel.' },
  },
  {
    id: 'milkshake', category: 'drinks', price: 6.95, photo: shakeImg,
    badge: null, spice: 0,
    name: { en: 'Vanilla Bean Milkshake', es: 'Malteada de Vainilla' },
    desc: { en: 'Thick-spun vanilla bean shake, topped with whipped cream.', es: 'Malteada espesa de vainilla, con crema batida.' },
  },
  {
    id: 'pecan-pie', category: 'desserts', price: 6.95, photo: pecanImg,
    badge: 'bestseller', spice: 0,
    name: { en: 'Pecan Pie Slice', es: 'Rebanada de Pastel de Nuez' },
    desc: { en: 'Classic Texas pecan pie, served warm with whipped cream.', es: 'Clásico pastel de nuez de Texas, tibio con crema batida.' },
  },
  {
    id: 'sheet-cake', category: 'desserts', price: 5.95, photo: cakeImg,
    badge: null, spice: 0,
    name: { en: 'Texas Sheet Cake', es: 'Pastel de Chocolate de Texas' },
    desc: { en: 'Rich chocolate sheet cake with warm fudge frosting.', es: 'Pastel de chocolate con glaseado tibio de chocolate.' },
  },
  {
    id: 'bread-pudding', category: 'desserts', price: 6.95, photo: puddingImg,
    badge: null, spice: 0,
    name: { en: 'Warm Bread Pudding', es: 'Budín de Pan Tibio' },
    desc: { en: 'Baked in-house daily, with vanilla ice cream and caramel.', es: 'Horneado en casa cada día, con helado de vainilla y caramelo.' },
  },
]

export const DEALS = [
  {
    id: 'deal-feast', price: 59.95, wasPrice: 72.9, photo: dealFeastImg,
    serves: { en: '4–5', es: '4–5' },
    name: { en: 'Family Feast — Brisket & Ribs', es: 'Festín Familiar — Brisket y Costillas' },
    desc: {
      en: '1 lb brisket, half rack ribs, 2 sausage links, 2 sides, 4 cornbread, 1L sweet tea.',
      es: '1 lb de brisket, media ración de costillas, 2 salchichas, 2 guarniciones, 4 panes de maíz, 1L de té dulce.',
    },
  },
  {
    id: 'deal-gameday', price: 39.95, wasPrice: 48.5, photo: dealGameImg,
    serves: { en: '3–4', es: '3–4' },
    name: { en: 'Game Day Spread', es: 'Paquete para el Partido' },
    desc: {
      en: '12 wings, mozzarella sticks, egg rolls, loaded fries and 3 dips.',
      es: '12 alitas, palitos de mozzarella, rollitos, papas con queso y 3 salsas.',
    },
  },
  {
    id: 'deal-two', price: 29.95, wasPrice: 36.9, photo: dealTwoImg,
    serves: { en: '2', es: '2' },
    name: { en: 'Dinner for Two', es: 'Cena para Dos' },
    desc: {
      en: '2 ribeye steaks, 2 sides, 2 cornbread and 2 craft lemonades.',
      es: '2 ribeyes, 2 guarniciones, 2 panes de maíz y 2 limonadas artesanales.',
    },
  },
]

export const REVIEWS = [
  {
    name: 'Marcus Johnson', stars: 5,
    text: {
      en: 'Best brisket in Austin, no question. It melts like butter, and ordering on WhatsApp is so easy.',
      es: 'El mejor brisket de Austin, sin duda. Se deshace como mantequilla, y pedir por WhatsApp es muy fácil.',
    },
  },
  {
    name: 'Emily Carter', stars: 5,
    text: {
      en: 'Ordered the Family Feast for game night. Everything arrived hot in 40 minutes. The ribs are a must-try.',
      es: 'Pedí el Festín Familiar para la noche de partido. Todo llegó caliente en 40 minutos. Las costillas son obligatorias.',
    },
  },
  {
    name: 'David Ramirez', stars: 4,
    text: {
      en: 'Great smash burger and proper sweet tea. Delivery was quick and the fries were still crispy.',
      es: 'Excelente hamburguesa smash y el té dulce como debe ser. La entrega fue rápida y las papas seguían crujientes.',
    },
  },
  {
    name: 'Sarah Thompson', stars: 5,
    text: {
      en: 'My kids love the mac & cheese — creamy and cheesy. We order every Friday now.',
      es: 'A mis hijos les encantan los macarrones con queso — cremosos y con mucho queso. Ahora pedimos cada viernes.',
    },
  },
  {
    name: 'James Whitfield', stars: 5,
    text: {
      en: 'Real oak smoke flavor, fair prices, and they actually answer on WhatsApp. The pecan pie is excellent.',
      es: 'Sabor real a humo de roble, precios justos, y de verdad contestan en WhatsApp. El pastel de nuez es excelente.',
    },
  },
]

export const FAQS = [
  {
    q: { en: 'Do you deliver?', es: '¿Hacen entregas a domicilio?' },
    a: {
      en: 'Yes — we deliver across Downtown, South Congress, Zilker, Mueller, Hyde Park, Round Rock, Cedar Park and Pflugerville. Delivery is $2.99, free over $35, and takes 30–45 minutes.',
      es: 'Sí — entregamos en Downtown, South Congress, Zilker, Mueller, Hyde Park, Round Rock, Cedar Park y Pflugerville. La entrega cuesta $2.99, es gratis en pedidos de más de $35, y tarda 30–45 minutos.',
    },
  },
  {
    q: { en: 'Do you take reservations?', es: '¿Aceptan reservaciones?' },
    a: {
      en: 'Yes — book a table right here on the site in under a minute. We hold your table for 15 minutes past the booking time. Walk-ins are always welcome too.',
      es: 'Sí — reserva una mesa aquí mismo en menos de un minuto. Guardamos tu mesa 15 minutos después de la hora reservada. También aceptamos clientes sin reserva.',
    },
  },
  {
    q: { en: 'Do you have gluten-free options?', es: '¿Tienen opciones sin gluten?' },
    a: {
      en: 'Yes. The brisket, ribs, smoked chicken and most sides are naturally gluten-free — just tell us when you order and we will plate it separately.',
      es: 'Sí. El brisket, las costillas, el pollo ahumado y la mayoría de las guarniciones no tienen gluten — solo avísanos al pedir y lo servimos por separado.',
    },
  },
  {
    q: { en: 'Do you cater events?', es: '¿Hacen catering para eventos?' },
    a: {
      en: 'Yes — from office lunches to weddings. Our Family Feasts scale up to 50+ people. Message us on WhatsApp or email and we will build a quote within a day.',
      es: 'Sí — desde almuerzos de oficina hasta bodas. Nuestros festines llegan a más de 50 personas. Escríbenos por WhatsApp o correo y te enviamos un presupuesto en un día.',
    },
  },
  {
    q: { en: 'Is there outdoor seating?', es: '¿Hay asientos al aire libre?' },
    a: {
      en: 'Yes — our oak-shaded patio seats 40, with string lights in the evening. It is first-come, first-served, and dogs are welcome out there.',
      es: 'Sí — nuestro patio bajo los robles tiene 40 asientos, con luces por la noche. Es por orden de llegada, y los perros son bienvenidos.',
    },
  },
  {
    q: { en: 'What payment methods do you accept?', es: '¿Qué métodos de pago aceptan?' },
    a: {
      en: 'Card, Apple Pay and cash — in the restaurant and on delivery. A tip for your driver is always appreciated.',
      es: 'Tarjeta, Apple Pay y efectivo — en el restaurante y en entregas. Una propina para tu repartidor siempre es bienvenida.',
    },
  },
]
