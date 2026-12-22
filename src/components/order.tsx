"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { BIZ, taka, wa } from "@/lib/data";
import { useCart, keyOf } from "@/lib/cart";

export function CartPage(){
  const {items,remove,setQty,total}=useCart();
  if(items.length===0) return <div className="py-20 text-center"><p className="font-display text-4xl">Your cart is empty</p><Link href="/shop" className="mt-5 inline-block rounded-full bg-ink px-7 py-3.5 font-bold text-ivory">Shop the collection</Link></div>;
  return <div className="grid gap-8 lg:grid-cols-[1.4fr_.6fr]">
    <ul className="grid gap-4">{items.map(i=>{const k=keyOf(i);return <li key={k} className="flex gap-4 rounded-3xl bg-white p-4 ring-1 ring-ink/5">
      {/* eslint-disable-next-line @next/next/no-img-element */}<img src={i.img} alt={i.name} className="h-28 w-22 w-[88px] rounded-2xl object-cover object-top"/>
      <div className="min-w-0 flex-1"><Link href={`/product/${i.slug}`} className="font-display text-2xl font-semibold">{i.name}</Link>
      <p className="text-sm text-mute">Size {i.size}{i.colour?` · ${i.colour}`:""} · {taka(i.price)} demo price</p>
      <div className="mt-3 flex items-center gap-3"><button onClick={()=>setQty(k,i.qty-1)} className="h-8 w-8 rounded-full ring-1 ring-ink/15">−</button><b>{i.qty}</b><button onClick={()=>setQty(k,i.qty+1)} className="h-8 w-8 rounded-full ring-1 ring-ink/15">+</button><span className="ml-auto font-bold">{taka(i.price*i.qty)}</span></div></div>
      <button onClick={()=>remove(k)} aria-label="Remove" className="self-start text-mute hover:text-red-700">✕</button></li>;})}</ul>
    <aside className="h-max rounded-3xl bg-ink p-6 text-ivory"><h2 className="font-display text-3xl">Summary</h2>
      <div className="mt-4 flex justify-between"><span className="text-ivory/70">Subtotal (demo)</span><b>{taka(total)}</b></div>
      <p className="mt-3 text-sm leading-relaxed text-ivory/65">Delivery charge and real prices are confirmed by the shop on WhatsApp — nothing is charged here.</p>
      <Link href="/checkout" className="mt-5 block rounded-full bg-gold px-6 py-3.5 text-center font-bold text-ink">Checkout via WhatsApp</Link>
      <Link href="/shop" className="mt-2 block rounded-full px-6 py-3 text-center font-bold ring-1 ring-white/25">Continue shopping</Link></aside>
  </div>;
}

export function CheckoutForm(){
  const {items,total,clear}=useCart(); const router=useRouter();
  const [f,setF]=useState({name:"",mobile:"",address:"",district:"Chattogram",note:""}); const [err,setErr]=useState("");
  const set=(k:string,v:string)=>setF(s=>({...s,[k]:v}));
  function submit(e:React.FormEvent){ e.preventDefault();
    if(items.length===0){ setErr("Your cart is empty — add a product first."); return; }
    if(f.name.trim().length<3){ setErr("Please write your full name."); return; }
    if(!/^01[3-9]\d{8}$/.test(f.mobile.trim())){ setErr("Mobile must be 11 digits starting 01, e.g. 01712345678."); return; }
    if(f.address.trim().length<8){ setErr("Please write your full address."); return; }
    const ref="RH-2026-"+Math.floor(10000+Math.random()*90000);
    const lines=items.map((i,idx)=>`${idx+1}. ${i.name}${i.colour?` (${i.colour})`:""} — Size ${i.size} × ${i.qty} = ${taka(i.price*i.qty)} (demo price)`);
    const msg=["আসসালামু আলাইকুম, RAHMANS থেকে অর্ডার করতে চাই।",`Order ref: ${ref}`,"",...lines,`Total (demo): ${taka(total)}`,"",`Name: ${f.name}`,`Mobile: ${f.mobile}`,`Address: ${f.address}, ${f.district}`,f.note?`Note: ${f.note}`:"","দয়া করে আসল দাম, ডেলিভারি ও available কিনা confirm করুন।"].filter(Boolean).join("\n");
    try{ const orders=JSON.parse(localStorage.getItem("rh_orders")||"[]"); orders.push({ref,name:f.name,mobile:f.mobile,total,items,at:new Date().toISOString()}); localStorage.setItem("rh_orders",JSON.stringify(orders)); }catch{}
    window.open(wa(msg),"_blank"); clear(); router.push(`/order-success?ref=${ref}`);
  }
  const input="w-full rounded-2xl border border-ink/15 bg-white px-5 py-3.5";
  return <div className="grid gap-8 lg:grid-cols-[1.25fr_.75fr]">
    <form onSubmit={submit} className="rounded-[2rem] bg-white p-6 ring-1 ring-ink/5 md:p-8">
      <h2 className="font-display text-3xl font-semibold">Delivery details</h2>
      <div className="mt-6 grid gap-4">
        <label className="grid gap-1.5 font-semibold">Full name<input className={input} value={f.name} onChange={e=>set("name",e.target.value)} placeholder="Your name"/></label>
        <label className="grid gap-1.5 font-semibold">Mobile (WhatsApp)<input className={input} inputMode="numeric" value={f.mobile} onChange={e=>set("mobile",e.target.value)} placeholder="01XXXXXXXXX"/></label>
        <label className="grid gap-1.5 font-semibold">Full address<textarea className={input} rows={3} value={f.address} onChange={e=>set("address",e.target.value)} placeholder="House, road, area"/></label>
        <label className="grid gap-1.5 font-semibold">District<select className={input} value={f.district} onChange={e=>set("district",e.target.value)}>{["Chattogram","Dhaka","Cumilla","Feni","Noakhali","Cox's Bazar","Other"].map(d=><option key={d}>{d}</option>)}</select></label>
        <label className="grid gap-1.5 font-semibold">Note (optional)<input className={input} value={f.note} onChange={e=>set("note",e.target.value)} placeholder="Anything the shop should know"/></label>
      </div>
      {err && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 font-semibold text-red-800">{err}</p>}
      <button className="mt-6 w-full rounded-full bg-gold px-7 py-4 text-lg font-bold text-ink transition hover:bg-gold-light">Send order on WhatsApp →</button>
      <p className="mt-3 text-center text-sm text-mute">Opens WhatsApp to the shop ({BIZ.whatsappDisplay}) with your order filled in. No payment is taken on this site.</p>
    </form>
    <aside className="h-max rounded-[2rem] bg-ink p-6 text-ivory md:p-8"><h2 className="font-display text-3xl">Your order</h2>
      {items.length===0 ? <p className="mt-4 text-ivory/70">Cart is empty. <Link href="/shop" className="text-gold-light underline">Shop first →</Link></p>
      : <><ul className="mt-4 grid gap-3">{items.map(i=><li key={keyOf(i)} className="flex justify-between gap-3 text-sm"><span>{i.name} <span className="text-ivory/60">({i.size}{i.colour?`, ${i.colour}`:""}) × {i.qty}</span></span><b>{taka(i.price*i.qty)}</b></li>)}</ul>
      <div className="mt-5 flex justify-between border-t border-white/15 pt-4 text-lg font-bold"><span>Total (demo)</span><span>{taka(total)}</span></div></>}
      <p className="mt-4 rounded-2xl bg-white/8 bg-white/10 p-4 text-sm leading-relaxed text-ivory/75">Demo preview: prices here are demo prices. The shop confirms real price, stock and delivery on WhatsApp before anything is final.</p>
    </aside>
  </div>;
}

export function SuccessClient(){
  const ref=useSearchParams().get("ref")||"";
  return <div className="mx-auto max-w-2xl py-16 text-center">
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold font-display text-4xl font-bold text-ink">✓</div>
    <h1 className="mt-6 font-display text-5xl font-semibold">Order ready in WhatsApp</h1>
    <p className="mt-4 leading-relaxed text-mute">Your order opened in WhatsApp to RAHMANS ({BIZ.whatsappDisplay}) — press <b className="text-ink">Send</b> there to place it. The shop will confirm real price, size and delivery.</p>
    {ref && <p className="mt-6 inline-block rounded-full bg-cream px-6 py-3 font-bold">Order ref: {ref}</p>}
    <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/track-order" className="rounded-full bg-ink px-7 py-3.5 font-bold text-ivory">Track this order</Link><Link href="/shop" className="rounded-full px-7 py-3.5 font-bold ring-1 ring-ink/20">Continue shopping</Link></div>
  </div>;
}

export function TrackClient(){
  const [q,setQ]=useState(""); const [result,setResult]=useState<any>(null); const [searched,setSearched]=useState(false);
  function search(e:React.FormEvent){ e.preventDefault(); setSearched(true);
    try{ const orders=JSON.parse(localStorage.getItem("rh_orders")||"[]");
      setResult(orders.find((o:any)=>o.ref.toLowerCase()===q.trim().toLowerCase()||o.mobile===q.trim())||null);
    }catch{ setResult(null); } }
  return <div className="mx-auto max-w-2xl">
    <form onSubmit={search} className="flex gap-2"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Order ref (RH-2026-XXXXX) or mobile" className="min-w-0 flex-1 rounded-full border border-ink/15 bg-white px-5 py-3.5"/><button className="rounded-full bg-ink px-7 py-3.5 font-bold text-ivory">Track</button></form>
    <p className="mt-3 text-sm text-mute">Demo tracking: orders saved in this browser only. For real status, WhatsApp the shop at {BIZ.whatsappDisplay}.</p>
    {searched && (result ? <div className="mt-6 rounded-3xl bg-white p-6 ring-1 ring-ink/5">
      <p className="font-display text-3xl font-semibold">{result.ref}</p>
      <p className="mt-2 text-mute">{result.name} · {result.mobile} · Total (demo) {taka(result.total)}</p>
      <ol className="mt-5 grid gap-3">{["Order sent to shop WhatsApp","Shop confirms price & stock","Delivery / pickup arranged"].map((s,i)=><li key={s} className="flex gap-3"><span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-bold ${i===0?"bg-gold text-ink":"bg-cream text-mute"}`}>{i+1}</span><span className={i===0?"font-bold":"text-mute"}>{s}{i===0?" — done when you pressed Send":""}</span></li>)}</ol>
    </div> : <p className="mt-6 rounded-3xl bg-cream p-6 font-semibold">No order found in this browser for “{q}”. Check the ref, or WhatsApp {BIZ.whatsappDisplay}.</p>)}
  </div>;
}
