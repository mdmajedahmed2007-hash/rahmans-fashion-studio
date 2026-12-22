"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
export type CartItem = { slug:string; name:string; img:string; price:number; size:string; colour?:string; qty:number };
type Ctx = { items:CartItem[]; add:(i:CartItem)=>void; remove:(k:string)=>void; setQty:(k:string,q:number)=>void; clear:()=>void; total:number; count:number; open:boolean; setOpen:(b:boolean)=>void };
const CartCtx = createContext<Ctx | null>(null);
export const keyOf = (i:CartItem) => `${i.slug}|${i.size}|${i.colour||""}`;
export function CartProvider({children}:{children:React.ReactNode}){
  const [items,setItems]=useState<CartItem[]>([]); const [open,setOpen]=useState(false);
  useEffect(()=>{ try{ const raw=localStorage.getItem("rh_cart"); if(raw) setItems(JSON.parse(raw)); }catch{} },[]);
  useEffect(()=>{ try{ localStorage.setItem("rh_cart",JSON.stringify(items)); }catch{} },[items]);
  const value=useMemo<Ctx>(()=>({
    items, open, setOpen,
    add:(i)=>{ setItems(prev=>{ const k=keyOf(i); const ex=prev.find(p=>keyOf(p)===k); return ex?prev.map(p=>keyOf(p)===k?{...p,qty:p.qty+i.qty}:p):[...prev,i]; }); setOpen(true); },
    remove:(k)=>setItems(prev=>prev.filter(p=>keyOf(p)!==k)),
    setQty:(k,q)=>setItems(prev=>q<1?prev.filter(p=>keyOf(p)!==k):prev.map(p=>keyOf(p)===k?{...p,qty:q}:p)),
    clear:()=>setItems([]),
    total:items.reduce((s,i)=>s+i.price*i.qty,0), count:items.reduce((s,i)=>s+i.qty,0),
  }),[items,open]);
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
export function useCart(){ const c=useContext(CartCtx); if(!c) throw new Error("cart"); return c; }
