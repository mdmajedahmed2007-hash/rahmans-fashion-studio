import { notFound } from "next/navigation";
import Link from "next/link";
import { COLLECTIONS, PRODUCTS } from "@/lib/data";
import { Eyebrow, ProductCard, Reveal } from "@/components/ui";
export function generateStaticParams(){return COLLECTIONS.map(c=>({slug:c.slug}));}
export default function Collection({params}:{params:{slug:string}}){
 const c=COLLECTIONS.find(x=>x.slug===params.slug); if(!c) notFound();
 const list=PRODUCTS.filter(p=>p.collection===c.slug);
 return <><section className="relative overflow-hidden bg-ink text-ivory">
  {/* eslint-disable-next-line @next/next/no-img-element */}<img src={c.img} alt={c.name} className="absolute inset-0 h-full w-full object-cover object-top opacity-40"/>
  <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28"><Reveal><Eyebrow dark>{c.bn}</Eyebrow>
  <h1 className="mt-3 font-display text-6xl font-semibold md:text-7xl">{c.name}</h1><p className="mt-4 max-w-xl text-lg text-ivory/80">{c.blurb}</p></Reveal></div></section>
 <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
  <p className="text-sm text-mute">{list.length} pieces · demo prices, confirmed on WhatsApp · <Link href="/shop" className="font-bold text-gold-deep">Shop all →</Link></p>
  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
 </section></>;}
