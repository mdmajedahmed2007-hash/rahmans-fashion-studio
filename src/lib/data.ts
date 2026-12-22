export const BIZ = {
  name: "RAHMANS",
  full: "RAHMANS — The Fashion Studio",
  sloganBn: "রাহমানস মানে প্রিমিয়াম এবং অনন্য",
  facebook: "https://www.facebook.com/rahmans.tfs",
  instagram: "https://www.instagram.com/rahmans.tfs",
  tiktok: "https://www.tiktok.com/@rahmans_tfs",
  whatsapp: "8801902037062",
  whatsappDisplay: "01902-037062",
  phone2: "01876-444392",
  outlets: [
    { name: "Elegy Sky Park Outlet", address: "Shop no. 402 & 4C, 4th Floor, Elegy Sky Park, Bahaddarhat, Chattogram 4203", img: "/images/storefront.webp", map: "https://www.google.com/maps/search/?api=1&query=Elegy+Sky+Park+Bahaddarhat+Chattogram" },
    { name: "Concord Mueen Square Outlet", address: "Shop no. 406-C, 3rd Floor, Concord Mueen Square, Nasirabad, Chattogram", img: "/images/store-jeans.webp", map: "https://www.google.com/maps/search/?api=1&query=Concord+Mueen+Square+Nasirabad+Chattogram" },
  ],
};
export const wa = (text: string) => `https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(text)}`;
export const taka = (n: number) => "৳" + n.toLocaleString("en-IN");

export type Product = { slug:string; name:string; bn:string; collection:string; price:number; compare?:number; img:string; gallery?:string[]; tag?:string; desc:string; colours?:{name:string;img:string;hex:string}[]; sizes?:string[] };
export const COLLECTIONS = [
  { slug:"shirts", name:"Shirts", bn:"শার্ট কালেকশন", img:"/images/shirts-rack.webp", blurb:"Premium solid boxy-fit, formal, striped and embroidered shirts — the signature RAHMANS edit." },
  { slug:"winter", name:"Winter Edit", bn:"শীতের কালেকশন", img:"/images/sweaters-rack.webp", blurb:"Cable-knit, knit polos and layered winter pieces from the Winter Festival collection." },
  { slug:"trousers", name:"Trousers", bn:"ট্রাউজার", img:"/images/store-racks.webp", blurb:"Formal trousers and everyday bottoms, styled in store with the shirt wall." },
  { slug:"caps-essentials", name:"Caps & Essentials", bn:"ক্যাপ ও এসেনশিয়াল", img:"/images/cap.webp", blurb:"Caps and finishing essentials — plus perfumes & essentials at the Concord outlet." },
];
export const PRODUCTS: Product[] = [
  { slug:"embroidered-floral-shirt", name:"Embroidered Floral Shirt", bn:"এমব্রয়ডারি শার্ট", collection:"shirts", price:1890, compare:2490, img:"/images/emb-black.webp", tag:"Signature", desc:"Chest floral embroidery on a clean premium shirt. Four colours, photographed in store — pick your shade.", colours:[
    {name:"Black",img:"/images/emb-black.webp",hex:"#171717"},{name:"Brown",img:"/images/emb-brown.webp",hex:"#5a3a28"},{name:"White",img:"/images/emb-white.webp",hex:"#f4f1ea"},{name:"Navy",img:"/images/emb-navy.webp",hex:"#1c2a4a"} ] },
  { slug:"grey-formal-shirt", name:"Charcoal Formal Shirt", bn:"ফরমাল শার্ট", collection:"shirts", price:1690, img:"/images/shirt-grey.webp", tag:"Formal", desc:"Fine-textured charcoal formal shirt from the store shirt wall — sharp with trousers, easy with denim." },
  { slug:"maroon-shirt", name:"Maroon Premium Shirt", bn:"মেরুন শার্ট", collection:"shirts", price:1690, img:"/images/shirt-maroon.webp", desc:"Deep maroon premium shirt with a smooth finish, held up in store exactly as you see it." },
  { slug:"striped-shirt", name:"Sky Stripe Shirt", bn:"স্ট্রাইপ শার্ট", collection:"shirts", price:1590, img:"/images/shirt-striped-light.webp", desc:"Light sky stripe shirt — fresh, formal-leaning, and made for Chattogram days." },
  { slug:"pastel-solid-shirt", name:"Pastel Solid Shirt Edit", bn:"প্যাস্টেল শার্ট", collection:"shirts", price:1490, img:"/images/pink-shirts.webp", tag:"In store", desc:"Soft pastel solids from the rack. Message on WhatsApp for the colour and size available today." },
  { slug:"cable-knit-sweater", name:"Cable-Knit Winter Sweater", bn:"কেবল-নিট সোয়েটার", collection:"winter", price:2490, compare:2990, img:"/images/cable-knit.webp", tag:"Winter Festival", desc:"Heavy cable-knit texture, close-up real photo. Part of the Winter Festival collection." },
  { slug:"brown-knit-polo", name:"Brown Knit Polo", bn:"নিট পোলো", collection:"winter", price:1790, img:"/images/knit-polo-brown.webp", desc:"Ribbed brown knit polo with an open collar — winter layering without the bulk." },
  { slug:"winter-sweater-rack", name:"Winter Sweater Collection", bn:"শীতের সোয়েটার", collection:"winter", price:1990, img:"/images/sweaters-rack.webp", tag:"New arrival", desc:"The winter rack in store: knits and sweaters in deep seasonal tones. Ask for today's pieces on WhatsApp." },
  { slug:"navy-formal-trousers", name:"Navy Formal Trousers", bn:"নেভি ট্রাউজার", collection:"trousers", price:1990, img:"/images/trousers-side.webp", gallery:["/images/trousers-side.webp","/images/trousers-back.webp"], desc:"Navy formal trousers with side-buckle detail — front and back shown in the real photos." },
  { slug:"premium-cap", name:"Premium Cap", bn:"প্রিমিয়াম ক্যাপ", collection:"caps-essentials", price:590, img:"/images/cap.webp", sizes:["Free size"], desc:"Cream premium cap with embroidered motif, photographed on the counter. One finishing touch, done right." },
  { slug:"tan-polo-shirt", name:"Tan Polo & Store Edit", bn:"ট্যান পোলো", collection:"shirts", price:1390, img:"/images/store-tan.webp", desc:"Tan polo styling from the store floor, next to the black shirt wall. Sizes confirmed on WhatsApp." },
];
export const REELS = [
  { title:"Newest Garment", sub:"Latest arrival", url:"https://www.facebook.com/reel/4680518772171779", img:"/images/model-bag.webp" },
  { title:"Leather Jacket", sub:"In store", url:"https://www.facebook.com/reel/1709566113851217", img:"/images/store-tan.webp" },
  { title:"Leather Jackets Trailer", sub:"New arrival", url:"https://www.facebook.com/reel/2001440817907602", img:"/images/hero-model.webp" },
  { title:"Jackets Rack", sub:"Winter edit", url:"https://www.facebook.com/reel/1143871055199180", img:"/images/sweaters-rack.webp" },
  { title:"Navy Boxy Shirt", sub:"Boxy-fit edit", url:"https://www.facebook.com/reel/1737557127734065", img:"/images/striped-rack.webp" },
  { title:"Sweatpants", sub:"Everyday comfort", url:"https://www.facebook.com/reel/3667729753389908", img:"/images/store-racks.webp" },
];
export const FAQS = [
  { q:"How do I order?", a:"Pick a product and size, add to cart, then checkout — your order opens in WhatsApp to 01902-037062 with everything filled in. Just press send." },
  { q:"Are the prices on this site final?", a:"Prices shown here are demo prices for this preview site. The shop confirms the real price, size and availability on WhatsApp before you pay anything." },
  { q:"Where are the outlets?", a:"Two outlets in Chattogram: Shop 402 & 4C, 4th Floor, Elegy Sky Park, Bahaddarhat; and Shop 406-C, 3rd Floor, Concord Mueen Square, Nasirabad." },
  { q:"What are the opening hours?", a:"The Facebook page lists the studio as always open. For a specific visit time, call or WhatsApp 01902-037062 to confirm." },
  { q:"Do you sell perfumes too?", a:"Yes — RAHMANS Perfumes & Essentials (decants and full bottles) is available at the Concord Mueen Square outlet. Ask on WhatsApp for today's collection." },
  { q:"Delivery, cash on delivery and returns?", a:"These terms are confirmed directly by the shop on WhatsApp or call (01902-037062 / 01876-444392) when you place your order." },
];
