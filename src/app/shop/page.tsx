import { ShopClient } from "@/components/shop";
import { Eyebrow, Reveal } from "@/components/ui";
export const metadata={title:"Shop — RAHMANS The Fashion Studio"};
export default function Shop(){return <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
<Reveal><Eyebrow>The collection</Eyebrow><h1 className="mt-3 font-display text-6xl font-semibold">Shop <span className="italic text-gold-deep">RAHMANS</span></h1>
<p className="mt-3 max-w-2xl text-mute">Shirts, winter knits, trousers and essentials — real in-store photos. Demo prices; the shop confirms on WhatsApp.</p></Reveal>
<div className="mt-10"><ShopClient/></div></section>;}
