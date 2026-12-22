import { BIZ, FAQS, wa } from "@/lib/data";
import { Eyebrow, Reveal } from "@/components/ui";
export const metadata={title:"Contact — RAHMANS"};
export default function Contact(){return <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
<Reveal><Eyebrow>Talk to the studio</Eyebrow><h1 className="mt-3 font-display text-6xl font-semibold">Contact <span className="italic text-gold-deep">RAHMANS</span></h1></Reveal>
<div className="mt-10 grid gap-5 md:grid-cols-3">
{[["WhatsApp (orders)",BIZ.whatsappDisplay,wa("আসসালামু আলাইকুম, RAHMANS থেকে অর্ডার করতে চাই।"),"Chat now"],
["Call the studio",BIZ.phone2,"tel:+8801876444392","Call now"],
["Facebook page","@rahmans.tfs",BIZ.facebook,"Open page ↗"]].map(([t,v,h,b])=><div key={t} className="rounded-[1.8rem] bg-white p-7 ring-1 ring-ink/5">
<p className="text-[11px] font-bold uppercase tracking-mega text-gold-deep">{t}</p><p className="mt-2 font-display text-3xl font-semibold">{v}</p>
<a href={h} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full bg-ink px-6 py-3 font-bold text-ivory">{b}</a></div>)}
</div>
<div className="mt-6 grid gap-5 md:grid-cols-2">{BIZ.outlets.map(o=><div key={o.name} className="rounded-[1.8rem] bg-cream p-7"><h2 className="font-display text-3xl font-semibold">{o.name}</h2><p className="mt-2 text-mute">{o.address}</p><a href={o.map} target="_blank" rel="noreferrer" className="mt-3 inline-block font-bold text-gold-deep underline-offset-4 hover:underline">Open in Maps ↗</a></div>)}</div>
<p className="mt-6 text-mute">Also on <a className="font-bold text-gold-deep" href={BIZ.instagram} target="_blank" rel="noreferrer">Instagram @rahmans.tfs</a> and <a className="font-bold text-gold-deep" href={BIZ.tiktok} target="_blank" rel="noreferrer">TikTok @rahmans_tfs</a>.</p>
<div className="mx-auto mt-14 max-w-4xl"><h2 className="font-display text-4xl font-semibold">Frequently asked</h2>
<div className="mt-6 grid gap-3">{FAQS.map(f=><details key={f.q} className="group rounded-2xl bg-white p-5 ring-1 ring-ink/5"><summary className="cursor-pointer list-none font-bold">{f.q}<span className="float-right text-gold-deep transition group-open:rotate-45">＋</span></summary><p className="mt-3 leading-relaxed text-mute">{f.a}</p></details>)}</div></div>
</section>;}
