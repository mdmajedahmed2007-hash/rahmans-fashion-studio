"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { COLLECTIONS, PRODUCTS, Product, taka, wa } from "@/lib/data";
import { ProductCard, DemoTag } from "@/components/ui";
import { useCart } from "@/lib/cart";

export function ShopClient({initial="all"}:{initial?:string}){
  const [cat,setCat]=useState(initial); const [q,setQ]=useState(""); const [sort,setSort]=useState("featured");
  const list=useMemo(()=>{ let l=PRODUCTS.filter(p=>(cat==="all"||p.collection===cat)&&(p.name+" "+p.bn).toLowerCase().includes(q.toLowerCase()));
    if(sort==="low") l=[...l].sort((a,b)=>a.price-b.price); if(sort==="high") l=[...l].sort((a,b)=>b.price-a.price); return l; },[cat,q,sort]);
  return <div>
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap gap-2">{[{slug:"all",name:"All"},...COLLECTIONS].map(c=><button key={c.slug} onClick={()=>setCat(c.slug)} className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${cat===c.slug?"bg-ink text-ivory":"bg-white ring-1 ring-ink/15 hover:bg-cream"}`}>{c.name}</button>)}</div>
      <div className="flex gap-2">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search shirts, knit, cap…" className="w-full min-w-0 flex-1 rounded-full border border-ink/15 bg-white px-5 py-2.5 lg:w-64"/>
        <select value={sort} onChange={e=>setSort(e.target.value)} className="rounded-full border border-ink/15 bg-white px-4 py-2.5 font-semibold"><option value="featured">Featured</option><option value="low">Price: low → high</option><option value="high">Price: high → low</option></select>
      </div>
    </div>
    <p className="mt-5 text-sm text-mute">{list.length} product{list.length===1?"":"s"} · all prices are demo prices, confirmed by the shop on WhatsApp.</p>
    {list.length===0 ? <div className="py-20 text-center"><p className="font-display text-3xl">Nothing matched</p><button onClick={()=>{setQ("");setCat("all");}} className="mt-4 rounded-full bg-ink px-6 py-3 font-bold text-ivory">Show everything</button></div>
    : <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map(p=><ProductCard key={p.slug} p={p}/>)}</div>}
  </div>;
}

export function ProductClient({p}:{p:Product}){
  const {add}=useCart(); const router=useRouter();
  const sizes=p.sizes||["M","L","XL","XXL"];
  const [size,setSize]=useState(sizes.includes("L")?"L":sizes[0]);
  const [colour,setColour]=useState(p.colours?.[0]);
  const [qty,setQty]=useState(1);
  const img=colour?.img||p.img; const gallery=p.gallery||(p.colours?p.colours.map(c=>c.img):[p.img]);
  const [main,setMain]=useState(img);
  const item={slug:p.slug,name:p.name,img,price:p.price,size,colour:colour?.name,qty};
  const related=PRODUCTS.filter(x=>x.collection===p.collection&&x.slug!==p.slug).slice(0,4);
  return <div>
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <div className="relative overflow-hidden rounded-[2rem] bg-cream ring-1 ring-ink/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={main} alt={p.name} className="aspect-[4/5] w-full object-cover object-top"/>
          <span className="absolute bottom-4 right-4"><DemoTag/></span>
          {p.tag && <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">{p.tag}</span>}
        </div>
        {gallery.length>1 && <div className="mt-3 flex gap-3">{gallery.map(g=><button key={g} onClick={()=>setMain(g)} className={`overflow-hidden rounded-2xl ring-2 ${main===g?"ring-gold":"ring-transparent"}`}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={g} alt="" className="h-20 w-16 object-cover object-top"/></button>)}</div>}
        <p className="mt-3 text-xs text-mute">Real in-store photo from RAHMANS — not AI-generated.</p>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-mega text-gold-deep">{p.bn} · {COLLECTIONS.find(c=>c.slug===p.collection)?.name}</p>
        <h1 className="mt-2 font-display text-5xl font-semibold leading-[1.02] md:text-6xl">{p.name}</h1>
        <div className="mt-4 flex flex-wrap items-baseline gap-3"><span className="font-display text-4xl font-bold">{taka(p.price)}</span>{p.compare && <span className="text-lg text-mute line-through">{taka(p.compare)}</span>}<DemoTag/></div>
        <p className="mt-2 text-sm text-mute">Demo price for this preview — real price, size & availability confirmed on WhatsApp.</p>
        <p className="mt-5 leading-relaxed text-mute">{p.desc}</p>
        {p.colours && <div className="mt-7"><p className="font-bold">Colour: {colour?.name}</p><div className="mt-3 flex gap-3">{p.colours.map(c=><button key={c.name} aria-label={c.name} onClick={()=>{setColour(c);setMain(c.img);}} className={`h-11 w-11 rounded-full ring-2 ring-offset-2 ring-offset-ivory ${colour?.name===c.name?"ring-gold":"ring-ink/15"}`} style={{background:c.hex}}/>)}</div></div>}
        <div className="mt-7"><p className="font-bold">Size</p><div className="mt-3 flex flex-wrap gap-2">{sizes.map(s=><button key={s} onClick={()=>setSize(s)} className={`min-w-14 rounded-full px-5 py-2.5 font-bold transition ${size===s?"bg-ink text-ivory":"bg-white ring-1 ring-ink/15 hover:bg-cream"}`}>{s}</button>)}</div></div>
        <div className="mt-7 flex items-center gap-4"><p className="font-bold">Qty</p><div className="flex items-center gap-3"><button onClick={()=>setQty(Math.max(1,qty-1))} className="h-10 w-10 rounded-full bg-white ring-1 ring-ink/15">−</button><span className="w-6 text-center font-bold">{qty}</span><button onClick={()=>setQty(qty+1)} className="h-10 w-10 rounded-full bg-white ring-1 ring-ink/15">+</button></div></div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <button onClick={()=>add(item)} className="rounded-full bg-ink px-7 py-4 font-bold text-ivory transition hover:bg-gold-deep">Add to cart</button>
          <button onClick={()=>{add(item);router.push("/checkout");}} className="rounded-full bg-gold px-7 py-4 font-bold text-ink transition hover:bg-gold-light">Buy now</button>
        </div>
        <a href={wa(`আসসালামু আলাইকুম, ${p.name}${colour?` (${colour.name})`:""}, Size ${size} — দাম ও available কিনা জানতে চাই।`)} target="_blank" rel="noreferrer" className="mt-3 block rounded-full px-7 py-4 text-center font-bold ring-1 ring-ink/20 transition hover:bg-cream">Ask on WhatsApp first</a>
        <div className="mt-8 grid gap-3 rounded-3xl bg-cream p-5 text-sm leading-relaxed text-mute">
          <p><b className="text-ink">Outlets:</b> Elegy Sky Park, Bahaddarhat · Concord Mueen Square, Nasirabad — Chattogram.</p>
          <p><b className="text-ink">Order:</b> checkout sends your order to the shop WhatsApp (01902-037062). Delivery/COD terms confirmed there.</p>
        </div>
      </div>
    </div>
    {related.length>0 && <section className="mt-16"><h2 className="font-display text-4xl font-semibold">You may also <span className="italic text-gold-deep">like</span></h2>
    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map(r=><ProductCard key={r.slug} p={r}/>)}</div></section>}
  </div>;
}
