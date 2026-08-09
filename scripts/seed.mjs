import { createClient } from "@sanity/client";

const token = process.env.SANITY_TOKEN;
if (!token) {
  console.error("Missing SANITY_TOKEN env var");
  process.exit(1);
}

const client = createClient({
  projectId: "n1pvz30w",
  dataset: "production",
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
});

const IMG = "https://images.unsplash.com/photo-";
const PHOTO = (id) => `${IMG}${id}?w=640&auto=format&fit=crop&q=60`;

const CATEGORIES = [
  { id: "coffee", label: "Coffee", labelAm: "ቡና", order: 0 },
  { id: "machiato", label: "Macchiato", labelAm: "ማኪያቶ", order: 1 },
  { id: "tea", label: "Tea", labelAm: "ሻይ", order: 2 },
  { id: "cold", label: "Cold & Juice", labelAm: "ቀዝቃዛ መጠጦች", order: 3 },
  { id: "breakfast", label: "Breakfast", labelAm: "ቁርስ", order: 4 },
  { id: "fastfood", label: "Fast Food", labelAm: "ፈጣን ምግብ", order: 5 },
  { id: "pastry", label: "Pastries", labelAm: "ፓስትሪ", order: 6 },
];

const SPECIALS = new Set([
  "buna-special",
  "spiced-macchiato",
  "tenadam-herbal-tea",
  "spris",
  "honey-pancake-stack",
  "yohanas-cheeseburger",
  "honey-cake-slice",
]);

const ITEMS = [
  { id: "buna", category: "coffee", name: "Buna", local: "ቡና", desc: "Freshly roasted, hand-poured from the jebena, the way it's always been made.", price: 40, tags: ["signature"], image: PHOTO("1509042239860-f550ce710b93"), order: 0 },
  { id: "espresso", category: "coffee", name: "Espresso", local: null, desc: "Short, dark, and no apologies.", price: 45, tags: [], image: PHOTO("1510591509098-f4fdc6d0ff04"), order: 1 },
  { id: "americano", category: "coffee", name: "Americano", local: null, desc: "Espresso, hot water, room to think.", price: 55, tags: [], image: PHOTO("1495474472287-4d71bcdd2085"), order: 2 },
  { id: "cappuccino", category: "coffee", name: "Cappuccino", local: null, desc: "Equal parts espresso, steamed milk, and foam.", price: 65, tags: [], image: PHOTO("1541167760496-1628856ab772"), order: 3 },
  { id: "mocha", category: "coffee", name: "Mocha", local: null, desc: "Espresso and steamed milk with dark chocolate.", price: 75, tags: [], image: PHOTO("1498804103079-a6351b050096"), order: 4 },
  { id: "cortado", category: "coffee", name: "Cortado", local: null, desc: "Espresso cut with a splash of warm milk, nothing more.", price: 60, tags: [], order: 5 },
  { id: "buna-special", category: "coffee", name: "Buna Special", local: "ቡና ስፔሻል", desc: "Sidamo beans, a knob of butter, a pinch of salt — a highland classic.", price: 70, tags: ["signature"], order: 6 },

  { id: "macchiato", category: "machiato", name: "Macchiato", local: null, desc: "Espresso 'stained' with a spoon of foam. Addis's favorite order.", price: 50, tags: ["signature"], image: PHOTO("1572442388796-11668a67e53d"), order: 0 },
  { id: "double-macchiato", category: "machiato", name: "Double Macchiato", local: null, desc: "Two shots, one spoon of foam, all business.", price: 60, tags: [], order: 1 },
  { id: "iced-macchiato", category: "machiato", name: "Iced Macchiato", local: null, desc: "Chilled over ice, foam floating on top.", price: 65, tags: [], image: PHOTO("1461023058943-07fcbe16d735"), order: 2 },
  { id: "caramel-macchiato", category: "machiato", name: "Caramel Macchiato", local: null, desc: "Vanilla, steamed milk, espresso, a caramel drizzle.", price: 70, tags: [], order: 3 },
  { id: "spiced-macchiato", category: "machiato", name: "Spiced Macchiato", local: null, desc: "Cardamom and cinnamon folded into the foam.", price: 70, tags: ["signature"], order: 4 },
  { id: "flat-white", category: "machiato", name: "Flat White", local: null, desc: "Ristretto shots under a thin layer of velvet milk.", price: 65, tags: [], order: 5 },

  { id: "shai", category: "tea", name: "Shai", local: "ሻይ", desc: "Black tea, brewed strong, poured hot.", price: 25, tags: [], image: PHOTO("1544787219-7f47ccb76574"), order: 0 },
  { id: "milk-tea", category: "tea", name: "Milk Tea", local: null, desc: "Shai softened with steamed milk.", price: 30, tags: [], order: 1 },
  { id: "ginger-tea", category: "tea", name: "Ginger Tea", local: null, desc: "Fresh ginger, steeped long, served warm.", price: 35, tags: [], order: 2 },
  { id: "tenadam-herbal-tea", category: "tea", name: "Tenadam Herbal Tea", local: "ጤናዓደም", desc: "Ethiopian rue leaves, earthy and grounding.", price: 35, tags: ["signature"], order: 3 },
  { id: "green-tea", category: "tea", name: "Green Tea", local: null, desc: "Light, grassy, gently caffeinated.", price: 35, tags: [], image: PHOTO("1627435601361-ec25f5b1d0e5"), order: 4 },
  { id: "lemon-honey-tea", category: "tea", name: "Lemon & Honey Tea", local: null, desc: "Black tea, fresh lemon, our own honey.", price: 40, tags: [], image: PHOTO("1556679343-c7306c1976bc"), order: 5 },

  { id: "iced-coffee", category: "cold", name: "Iced Coffee", local: null, desc: "Cold-poured buna over ice, unsweetened.", price: 60, tags: [], order: 0 },
  { id: "avocado-juice", category: "cold", name: "Avocado Juice", local: null, desc: "Thick, creamy, spooned as much as sipped.", price: 55, tags: [], image: PHOTO("1610970881699-44a5587cabec"), order: 1 },
  { id: "spris", category: "cold", name: "Spris", local: "ስፕሪስ", desc: "Layered avocado, mango, and papaya in one glass.", price: 70, tags: ["signature"], order: 2 },
  { id: "mango-juice", category: "cold", name: "Mango Juice", local: null, desc: "Ripe mango, blended fresh to order.", price: 55, tags: [], image: PHOTO("1546173159-315724a31696"), order: 3 },
  { id: "fresh-lemonade", category: "cold", name: "Fresh Lemonade", local: null, desc: "Lemon, a little sugar, a lot of ice.", price: 45, tags: [], image: PHOTO("1523677011781-c91d1bbe2f9e"), order: 4 },
  { id: "iced-tea", category: "cold", name: "Iced Tea", local: null, desc: "Chilled shai over ice with a lemon wedge.", price: 45, tags: [], order: 5 },

  { id: "ful-medames", category: "breakfast", name: "Ful Medames", local: "ፉል", desc: "Mashed fava beans, olive oil, chili, served with fresh bread.", price: 90, tags: ["veg"], order: 0 },
  { id: "chechebsa", category: "breakfast", name: "Chechebsa", local: "ጨጨብሳ", desc: "Shredded flatbread tossed in berbere butter.", price: 85, tags: [], order: 1 },
  { id: "firfir", category: "breakfast", name: "Firfir", local: "ፍርፍር", desc: "Torn injera folded through a spiced tomato sauce.", price: 95, tags: ["spicy"], order: 2 },
  { id: "genfo", category: "breakfast", name: "Genfo", local: "ገንፎ", desc: "Barley porridge with a well of spiced butter at the center.", price: 80, tags: ["veg"], order: 3 },
  { id: "scrambled-eggs", category: "breakfast", name: "Scrambled Eggs & Toast", local: null, desc: "Soft eggs, herbs, buttered toast.", price: 75, tags: [], image: PHOTO("1482049016688-2d3e1b311543"), order: 4 },
  { id: "honey-pancake-stack", category: "breakfast", name: "Honey Pancake Stack", local: null, desc: "Three pancakes, warm honey, cinnamon butter.", price: 90, tags: ["signature"], image: PHOTO("1567620905732-2d1ec7ab7445"), order: 5 },

  { id: "yohanas-cheeseburger", category: "fastfood", name: "Yohana's Cheeseburger", local: null, desc: "Beef patty, cheddar, house sauce, toasted bun.", price: 180, tags: ["signature"], image: PHOTO("1568901346375-23c9450c58cd"), order: 0 },
  { id: "club-sandwich", category: "fastfood", name: "Club Sandwich", local: null, desc: "Chicken, egg, lettuce, tomato, triple-stacked.", price: 160, tags: [], image: PHOTO("1528735602780-2552fd46c7af"), order: 1 },
  { id: "chicken-sambusa", category: "fastfood", name: "Chicken Sambusa (3 pcs)", local: null, desc: "Crisp pastry, spiced chicken filling.", price: 90, tags: ["spicy"], order: 2 },
  { id: "margherita-pizza", category: "fastfood", name: "Margherita Pizza", local: null, desc: "Personal size, tomato, mozzarella, basil.", price: 220, tags: [], image: PHOTO("1513104890138-7c749659a591"), order: 3 },
  { id: "loaded-fries", category: "fastfood", name: "Loaded Fries", local: null, desc: "Fries, melted cheese, jalapeño, house sauce.", price: 110, tags: ["spicy"], image: PHOTO("1573080496219-bb080dd4f877"), order: 4 },
  { id: "hot-dog", category: "fastfood", name: "Hot Dog", local: null, desc: "Grilled sausage, mustard, crisp onions.", price: 130, tags: [], image: PHOTO("1623246123320-0d6636755796"), order: 5 },

  { id: "butter-croissant", category: "pastry", name: "Butter Croissant", local: null, desc: "Laminated, flaky, baked each morning.", price: 55, tags: [], image: PHOTO("1555507036-ab1f4038808a"), order: 0 },
  { id: "honey-cake-slice", category: "pastry", name: "Honey Cake Slice", local: null, desc: "Layered sponge soaked in our own honey.", price: 85, tags: ["signature"], order: 1 },
  { id: "baklava", category: "pastry", name: "Baklava", local: null, desc: "Walnut, phyllo, honey syrup.", price: 65, tags: [], order: 2 },
  { id: "chocolate-chip-cookie", category: "pastry", name: "Chocolate Chip Cookie", local: null, desc: "Chewy center, crisp edge.", price: 40, tags: [], image: PHOTO("1499636136210-6f4ee915583e"), order: 3 },
  { id: "glazed-donut", category: "pastry", name: "Glazed Donut", local: null, desc: "Simple, sweet, still warm.", price: 45, tags: [], image: PHOTO("1551024601-bec78aea704b"), order: 4 },
  { id: "cinnamon-roll", category: "pastry", name: "Cinnamon Roll", local: null, desc: "Rolled, baked, finished with icing.", price: 70, tags: [], image: PHOTO("1509365465985-25d11c17e812"), order: 5 },
];

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

async function uploadImage(url) {
  if (!url) return null;
  const res = await fetch(url);
  if (!res.ok) {
    console.warn(`  ! failed to fetch ${url}: ${res.status}`);
    return null;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const ext = res.headers.get("content-type")?.includes("png") ? "png" : "jpg";
  const asset = await client.assets.upload("image", buf, { filename: `seed-${Date.now()}.${ext}` });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
}

async function main() {
  const catIds = {};
  for (const c of CATEGORIES) {
    const id = `cat-${c.id}`;
    const doc = {
      _id: id,
      _type: "category",
      title: c.label,
      titleAm: c.labelAm,
      slug: { _type: "slug", current: c.id },
      order: c.order,
    };
    await client.createOrReplace(doc);
    catIds[c.id] = id;
    console.log(`category: ${c.label}`);
  }

  let uploaded = 0;
  for (const item of ITEMS) {
    const image = await uploadImage(item.image);
    if (image) uploaded++;
    const doc = {
      _id: `menuItem-${item.id}`,
      _type: "menuItem",
      name: item.name,
      local: item.local ?? "",
      desc: item.desc,
      price: item.price,
      tags: item.tags,
      special: SPECIALS.has(item.id),
      order: item.order,
      category: { _type: "reference", _ref: catIds[item.category] },
    };
    if (image) doc.image = image;
    await client.createOrReplace(doc);
    console.log(`menuItem: ${item.name}`);
  }

  console.log(`\nDone. ${CATEGORIES.length} categories, ${ITEMS.length} items, ${uploaded} images uploaded.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
