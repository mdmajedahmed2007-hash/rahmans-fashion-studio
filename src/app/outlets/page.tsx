import { BIZ, wa } from "@/lib/data";
import { Eyebrow, Reveal } from "@/components/ui";
export const metadata={title:"Outlets — RAHMANS Chattogram"};
export default function Outlets(){return <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
<Reveal><Eyebrow>Visit us</Eyebrow><h1 className="mt-3 font-display text-6xl font-semibold">Our <span className="italic text-gold-deep">outlets</span></h1>
<p className="mt-3 max-w-2xl text-mute">Two studio doors in Chattogram. The page lists us as always open — call or WhatsApp {BIZ.whatsappDisplay} to confirm your visit.</p></Reveal>
<div className="mt-10 grid gap-6 md:grid-cols-2">{BIZ.outlets.map((o,i)=><Reveal key={o.name} delay={i*90}><article className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-ink/5">
{/* eslint-disable-next-line @next/next/no-img-element */}<img src={o.img} alt={o.name} className="aspect-[16/10] w-full object-cover object-top"/>
<div className="p-7"><h2 className="font-display text-4xl font-semibold">{o.name}</h2><p className="mt-3 leading-relaxed text-mute">{o.address}</p>
<p className="mt-3 font-semibold">WhatsApp {BIZ.whatsappDisplay} · Call {BIZ.phone2}</p>
<div className="mt-5 flex flex-wrap gap-2"><a href={o.map} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-6 py-3 font-bold text-ivory">Open in Maps ↗</a>
<a href={wa(`আসসালামু আলাইকুম, ${o.name} আউটলেট সম্পর্কে জানতে চাই।`)} target="_blank" rel="noreferrer" className="rounded-full bg-gold px-6 py-3 font-bold text-ink">WhatsApp outlet</a></div></div></article></Reveal>)}</div>
<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{["/images/store-racks.webp","/images/store-jeans.webp","/images/shirts-rack.webp","/images/striped-pink.webp"].map(src=>
/* eslint-disable-next-line @next/next/no-img-element */<img key={src} src={src} alt="Inside RAHMANS store" loading="lazy" className="aspect-[4/3] w-full rounded-[1.6rem] object-cover object-top"/>)}</div>
</section>;}
