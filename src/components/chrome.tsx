"use client";
import React, { useState } from "react";
import Link from "next/link";
import { BIZ, taka, wa } from "@/lib/data";
import { useCart, keyOf } from "@/lib/cart";

const NAV=[["Home","/"],["Shop","/shop"],["Shirts","/collections/shirts"],["Winter","/collections/winter"],["About","/about"],["Outlets","/outlets"],["Contact","/contact"]];
export function Header(){
  const {count,setOpen}=useCart(); const [menu,setMenu]=useState(false);
  return <header className="sticky top-0 z-40">
    <div className="bg-ink px-4 py-2 text-center text-[12px] font-semibold text-ivory">❄ Winter Festival — upto <span className="text-gold-light">30% discount</span> · {BIZ.sloganBn} · <a className="underline underline-offset-2" href={wa("আসসালামু আলাইকুম, Winter Festival অফার সম্পর্কে জানতে চাই।")} target="_blank" rel="noreferrer">WhatsApp {BIZ.whatsappDisplay}</a></div>
    <div className="border-b border-ink/10 bg-ivory/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.webp" alt="RAHMANS logo" className="h-12 w-12 rounded-full object-cover ring-2 ring-gold"/>
          <span className="leading-none"><span className="block font-display text-[26px] font-bold tracking-[0.18em]">RAHMANS</span><span className="mt-1 block text-[10px] font-bold uppercase tracking-mega text-gold-deep">The Fashion Studio</span></span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex">{NAV.map(([n,h])=><Link key={h} href={h} className="transition hover:text-gold-deep">{n}</Link>)}</nav>
        <div className="flex items-center gap-2">
          <a href={`tel:+${BIZ.whatsapp}`} className="hidden rounded-full px-4 py-2 text-sm font-bold ring-1 ring-ink/20 transition hover:bg-cream md:block">☎ {BIZ.whatsappDisplay}</a>
          <button onClick={()=>setOpen(true)} className="rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-ivory transition hover:bg-gold-deep">Cart{count?` (${count})`:""}</button>
          <button onClick={()=>setMenu(!menu)} aria-label="Menu" className="rounded-full px-3 py-2 text-xl ring-1 ring-ink/20 lg:hidden">☰</button>
        </div>
      </div>
      {menu && <nav className="grid gap-1 border-t border-ink/10 px-4 py-3 lg:hidden">{NAV.map(([n,h])=><Link key={h} href={h} onClick={()=>setMenu(false)} className="rounded-xl px-3 py-2.5 font-semibold hover:bg-cream">{n}</Link>)}</nav>}
    </div>
  </header>;
}
export function CartDrawer(){
  const {items,open,setOpen,remove,setQty,total}=useCart();
  if(!open) return null;
  return <div className="fixed inset-0 z-50">
    <button aria-label="Close cart" onClick={()=>setOpen(false)} className="absolute inset-0 bg-ink/60 backdrop-blur-[2px]"/>
    <aside className="absolute right-0 top-0 flex h-full w-[min(420px,92vw)] flex-col bg-ivory shadow-2xl">
      <div className="flex items-center justify-between border-b border-ink/10 p-5"><h2 className="font-display text-3xl font-semibold">Your Cart</h2><button onClick={()=>setOpen(false)} className="rounded-full px-3 py-1 text-xl ring-1 ring-ink/20">✕</button></div>
      <div className="flex-1 overflow-y-auto p-5">
        {items.length===0 ? <div className="py-14 text-center"><p className="font-display text-2xl">Cart is empty</p><Link href="/shop" onClick={()=>setOpen(false)} className="mt-4 inline-block rounded-full bg-ink px-6 py-3 font-bold text-ivory">Shop the edit</Link></div>
        : <ul className="grid gap-4">{items.map(i=>{const k=keyOf(i); return <li key={k} className="flex gap-3 rounded-2xl bg-white p-3 ring-1 ring-ink/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={i.img} alt={i.name} className="h-20 w-16 rounded-xl object-cover object-top"/>
          <div className="min-w-0 flex-1"><p className="truncate font-bold">{i.name}</p><p className="text-sm text-mute">Size {i.size}{i.colour?` · ${i.colour}`:""} · demo price</p>
          <div className="mt-2 flex items-center gap-3"><button onClick={()=>setQty(k,i.qty-1)} className="h-7 w-7 rounded-full ring-1 ring-ink/20">−</button><span className="font-bold">{i.qty}</span><button onClick={()=>setQty(k,i.qty+1)} className="h-7 w-7 rounded-full ring-1 ring-ink/20">+</button><span className="ml-auto font-bold">{taka(i.price*i.qty)}</span></div></div>
          <button onClick={()=>remove(k)} aria-label="Remove" className="self-start text-mute hover:text-red-700">✕</button></li>;})}</ul>}
      </div>
      {items.length>0 && <div className="border-t border-ink/10 p-5"><div className="flex justify-between text-lg font-bold"><span>Total (demo)</span><span>{taka(total)}</span></div>
        <Link href="/checkout" onClick={()=>setOpen(false)} className="mt-4 block rounded-full bg-gold px-6 py-3.5 text-center font-bold text-ink transition hover:bg-gold-light">Checkout via WhatsApp</Link>
        <Link href="/cart" onClick={()=>setOpen(false)} className="mt-2 block rounded-full px-6 py-3 text-center font-bold ring-1 ring-ink/20">View cart</Link></div>}
    </aside>
  </div>;
}
export function Footer(){
  return <footer className="relative overflow-hidden bg-ink text-ivory">
    <span aria-hidden className="pointer-events-none absolute -right-8 top-0 select-none font-display text-[22rem] font-bold leading-none text-white/[0.04]">R</span>
    <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
      <div><div className="flex items-center gap-3">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/logo.webp" alt="RAHMANS logo" className="h-14 w-14 rounded-full object-cover ring-2 ring-gold"/><span className="font-display text-2xl font-bold tracking-[0.16em]">RAHMANS</span></div>
      <p className="mt-4 text-ivory/70">{BIZ.sloganBn}<br/>Premium menswear in Chattogram — shirts, winter knits, trousers, caps & essentials.</p></div>
      <div><h3 className="font-display text-xl text-gold-light">Shop</h3><ul className="mt-3 grid gap-2 text-ivory/75"><li><Link href="/shop">All products</Link></li><li><Link href="/collections/shirts">Shirts</Link></li><li><Link href="/collections/winter">Winter Edit</Link></li><li><Link href="/collections/trousers">Trousers</Link></li><li><Link href="/collections/caps-essentials">Caps & Essentials</Link></li></ul></div>
      <div><h3 className="font-display text-xl text-gold-light">Outlets</h3>{BIZ.outlets.map(o=><p key={o.name} className="mt-3 text-sm leading-relaxed text-ivory/75"><b className="text-ivory">{o.name}</b><br/>{o.address}</p>)}</div>
      <div><h3 className="font-display text-xl text-gold-light">Contact</h3><ul className="mt-3 grid gap-2 text-ivory/75">
        <li><a href={wa("আসসালামু আলাইকুম, RAHMANS থেকে একটি প্রোডাক্ট সম্পর্কে জানতে চাই।")} target="_blank" rel="noreferrer">WhatsApp {BIZ.whatsappDisplay}</a></li>
        <li><a href="tel:+8801876444392">Call {BIZ.phone2}</a></li>
        <li><a href={BIZ.facebook} target="_blank" rel="noreferrer">Facebook ↗</a></li>
        <li><a href={BIZ.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></li>
        <li><a href={BIZ.tiktok} target="_blank" rel="noreferrer">TikTok ↗</a></li>
        <li><Link href="/track-order">Track order</Link> · <Link href="/policies">Policies</Link></li></ul></div>
    </div>
    <div className="relative border-t border-white/10 px-4 py-5 text-center text-sm text-ivory/55">© RAHMANS — The Fashion Studio, Chattogram · Demo preview site — prices labelled demo, confirmed by the shop on WhatsApp.</div>
  </footer>;
}
export function Floating(){
  const {count,setOpen}=useCart();
  return <>
    <a href={wa("আসসালামু আলাইকুম, RAHMANS থেকে অর্ডার করতে চাই।")} target="_blank" rel="noreferrer" className="fixed bottom-24 right-4 z-40 hidden rounded-full bg-[#128c4a] px-5 py-3 font-bold text-white shadow-2xl transition hover:scale-105 md:block">WhatsApp</a>
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 bg-ink text-center text-sm font-bold text-ivory md:hidden">
      <Link href="/shop" className="py-3.5">Shop</Link>
      <a href={wa("আসসালামু আলাইকুম, RAHMANS থেকে অর্ডার করতে চাই।")} target="_blank" rel="noreferrer" className="bg-[#128c4a] py-3.5">WhatsApp</a>
      <button onClick={()=>setOpen(true)} className="py-3.5">Cart{count?` (${count})`:""}</button>
    </div>
    <div className="h-12 md:hidden"/>
  </>;
}
