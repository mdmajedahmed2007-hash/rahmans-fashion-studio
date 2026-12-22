"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Product, taka, REELS } from "@/lib/data";
import { useCart } from "@/lib/cart";

export function Reveal({children,delay=0,className=""}:{children:React.ReactNode;delay?:number;className?:string}){
  const ref=useRef<HTMLDivElement>(null); const [on,setOn]=useState(false);
  useEffect(()=>{ const el=ref.current; if(!el) return; const t=setTimeout(()=>setOn(true),900);
    const io=new IntersectionObserver(e=>{ if(e[0].isIntersecting){ setOn(true); io.disconnect(); } },{threshold:0.08});
    io.observe(el); return ()=>{ clearTimeout(t); io.disconnect(); }; },[]);
  return <div ref={ref} className={className} style={{transform:on?"none":"translateY(26px)",transition:`transform .8s cubic-bezier(.2,.7,.2,1) ${delay}ms`}}>{children}</div>;
}
export function Eyebrow({children,dark=false}:{children:React.ReactNode;dark?:boolean}){
  return <p className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-mega ${dark?"text-gold-light":"text-gold-deep"}`}><span className="h-px w-10 bg-gold"/>{children}</p>;
}
export function DemoTag(){ return <span className="rounded-full bg-ink/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-light">Demo price</span>; }
export function ProductCard({p}:{p:Product}){
  const {add}=useCart();
  return <article className="group overflow-hidden rounded-[1.4rem] bg-white text-ink shadow-[0_18px_45px_-24px_rgba(13,11,8,.45)] ring-1 ring-ink/5 transition duration-500 hover:-translate-y-1.5">
    <Link href={`/product/${p.slug}`} className="relative block overflow-hidden bg-cream">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.img} alt={p.name} loading="lazy" className="aspect-[4/5] w-full object-cover object-top transition duration-700 group-hover:scale-[1.06]"/>
      {p.tag && <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">{p.tag}</span>}
      <span className="absolute bottom-3 right-3"><DemoTag/></span>
    </Link>
    <div className="p-5">
      <p className="text-[11px] font-bold uppercase tracking-mega text-gold-deep">{p.bn}</p>
      <Link href={`/product/${p.slug}`} className="mt-1 block font-display text-2xl font-semibold leading-tight hover:text-gold-deep">{p.name}</Link>
      <div className="mt-2 flex flex-wrap items-baseline gap-2"><span className="text-lg font-bold">{taka(p.price)}</span>{p.compare && <span className="text-sm text-mute line-through">{taka(p.compare)}</span>}<span className="text-xs text-mute">demo price</span></div>
      <div className="mt-4 flex gap-2">
        <button onClick={()=>add({slug:p.slug,name:p.name,img:p.img,price:p.price,size:p.sizes?.[0]||"L",colour:p.colours?.[0]?.name,qty:1})} className="flex-1 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-ivory transition hover:bg-gold-deep">Add to cart</button>
        <Link href={`/product/${p.slug}`} className="rounded-full px-4 py-2.5 text-sm font-bold ring-1 ring-ink/20 transition hover:bg-cream">Details</Link>
      </div>
    </div>
  </article>;
}
export function ReelsGrid(){
  const [active,setActive]=useState<string|null>(null);
  return <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
    {REELS.map(r=> <div key={r.url} className="overflow-hidden rounded-3xl bg-coal ring-1 ring-white/10">
      {active===r.url
        ? <iframe title={r.title} src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(r.url)}&show_text=false`} className="aspect-[9/16] w-full" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture" allowFullScreen/>
        : <button onClick={()=>setActive(r.url)} className="group relative block w-full text-left" aria-label={`Play ${r.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.img} alt={r.title} loading="lazy" className="aspect-[9/16] w-full object-cover object-top opacity-90 transition duration-700 group-hover:scale-105"/>
            <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent"/>
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-xl text-ink shadow-xl transition group-hover:scale-110">▶</span>
            <span className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-ivory">Tap to watch here</span>
          </button>}
      <div className="p-4"><p className="font-display text-lg font-semibold leading-tight text-ivory">{r.title}</p><p className="text-[11px] font-bold uppercase tracking-wider text-gold-light">{r.sub}</p>
      <a href={r.url} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs text-ivory/70 underline-offset-4 hover:underline">Facebook ↗</a></div>
    </div>)}
  </div>;
}
