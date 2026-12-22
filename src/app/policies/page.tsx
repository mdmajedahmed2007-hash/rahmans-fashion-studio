import { BIZ, wa } from "@/lib/data";
import { Eyebrow } from "@/components/ui";
export const metadata={title:"Policies — RAHMANS"};
const S=[["Ordering","Orders are placed by WhatsApp: checkout on this site opens WhatsApp to 01902-037062 with your items, size and address filled in. Your order is confirmed only when the shop replies and confirms price, stock and delivery."],
["Prices","Prices shown on this preview site are demo prices, labelled on every product. The real price is confirmed by the shop on WhatsApp before payment. Winter Festival offers (upto 30% discount) apply as announced by the shop."],
["Delivery & payment","Delivery area, charge, cash-on-delivery and payment methods are confirmed directly by the shop on WhatsApp or call (01902-037062 / 01876-444392) when you order — they are not fixed on this demo site."],
["Exchange & returns","Exchange/return terms are confirmed by the shop at order time. Please check size and colour with the shop on WhatsApp before confirming, and keep your order reference (RH-2026-XXXXX)."],
["Outlet visits","Elegy Sky Park (Bahaddarhat) and Concord Mueen Square (Nasirabad), Chattogram. The Facebook page lists the studio as always open; call ahead to confirm your visit time."]];
export default function Policies(){return <section className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
<Eyebrow>Good to know</Eyebrow><h1 className="mt-3 font-display text-6xl font-semibold">Policies</h1>
<div className="mt-10 grid gap-4">{S.map(([t,b])=><article key={t} className="rounded-3xl bg-white p-7 ring-1 ring-ink/5"><h2 className="font-display text-3xl font-semibold">{t}</h2><p className="mt-3 leading-relaxed text-mute">{b}</p></article>)}</div>
<a href={wa("আসসালামু আলাইকুম, ডেলিভারি ও পেমেন্ট সম্পর্কে জানতে চাই।")} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-full bg-gold px-7 py-3.5 font-bold text-ink">Ask on WhatsApp</a>
</section>;}
