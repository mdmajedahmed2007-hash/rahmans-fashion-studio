import { notFound } from "next/navigation";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";
import { ProductClient } from "@/components/shop";
export function generateStaticParams(){return PRODUCTS.map(p=>({slug:p.slug}));}
export function generateMetadata({params}:{params:{slug:string}}){const p=PRODUCTS.find(x=>x.slug===params.slug);return{title:p?`${p.name} — RAHMANS`:"RAHMANS",description:p?.desc};}
export default function Product({params}:{params:{slug:string}}){
 const p=PRODUCTS.find(x=>x.slug===params.slug); if(!p) notFound();
 return <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
 <p className="mb-6 text-sm text-mute"><Link href="/" className="hover:text-gold-deep">Home</Link> / <Link href="/shop" className="hover:text-gold-deep">Shop</Link> / <span className="font-semibold text-ink">{p.name}</span></p>
 <ProductClient p={p}/></section>;}
