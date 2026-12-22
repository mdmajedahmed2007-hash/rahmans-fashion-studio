import Link from "next/link";
import { BIZ, COLLECTIONS, PRODUCTS, FAQS, wa } from "@/lib/data";
import { Reveal, Eyebrow, ProductCard, ReelsGrid } from "@/components/ui";

const MARQUEE=["Boxy-Fit Shirts","Winter Festival · Upto 30% Off","Leather Jackets","Cable Knit","Embroidered Shirts","Formal Trousers","Perfumes & Essentials","Chattogram"];
export default function Home(){
  const signature=PRODUCTS.slice(0,4); const winter=PRODUCTS.filter(p=>p.collection==="winter");
  return <>
  {/* HERO */}
  <section className="relative overflow-hidden bg-ink text-ivory">
    <span aria-hidden className="pointer-events-none absolute -left-10 bottom-0 select-none font-display text-[26rem] font-bold leading-[0.75] text-white/[0.045]">R</span>
    <span aria-hidden className="absolute right-3 top-24 hidden select-none text-[11px] font-bold uppercase tracking-mega text-gold-light/70 xl:block" style={{writingMode:"vertical-rl"}}>The Fashion Studio · Chattogram</span>
    <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 md:px-6 lg:grid-cols-[1.05fr_.95fr] lg:pb-24 lg:pt-16">
      <Reveal>
        <Eyebrow dark>Elegy Sky Park · Concord Mueen Square</Eyebrow>
        <h1 className="mt-5 font-display text-6xl font-semibold leading-[0.95] md:text-8xl">Premium<br/><span className="italic text-gold-light">is not a price.</span><br/>It is a presence.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">{BIZ.sloganBn} — boxy-fit shirts, winter knits, leather jackets and finishing essentials, styled across two Chattogram outlets.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/shop" className="rounded-full bg-gold px-8 py-4 font-bold text-ink shadow-[0_18px_40px_-16px_rgba(195,154,59,.9)] transition hover:-translate-y-0.5 hover:bg-gold-light">Shop the collection</Link>
          <a href={wa("আসসালামু আলাইকুম, Winter Festival কালেকশন দেখতে চাই।")} target="_blank" rel="noreferrer" className="rounded-full px-8 py-4 font-bold ring-1 ring-ivory/35 transition hover:bg-white/10">WhatsApp the studio</a>
        </div>
        <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/12 pt-6">
          {[["4.4K","Facebook followers"],["2","Chattogram outlets"],["30%","Winter Festival, upto"]].map(([n,l])=><div key={l}><p className="font-display text-4xl font-bold text-gold-light">{n}</p><p className="mt-1 text-sm text-ivory/65">{l}</p></div>)}
        </div>
      </Reveal>
      <Reveal delay={120} className="relative mx-auto w-full max-w-[520px]">
        <div className="arch overflow-hidden ring-1 ring-gold/50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-model.webp" alt="RAHMANS customer with studio bag in store" className="aspect-[3/4] w-full object-cover object-top"/>
        </div>
        <div className="floaty absolute -left-3 bottom-10 rounded-3xl bg-ivory px-5 py-4 text-ink shadow-2xl md:-left-10">
          <p className="font-display text-3xl font-bold">Upto 30% off</p><p className="text-sm text-mute">Winter Festival · in store & WhatsApp</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.webp" alt="RAHMANS gold monogram" className="absolute -right-2 top-8 h-24 w-24 rounded-full object-cover shadow-2xl ring-2 ring-gold md:-right-6"/>
      </Reveal>
    </div>
  </section>
  {/* MARQUEE */}
  <div className="overflow-hidden border-y border-gold/30 bg-cream py-3.5"><div className="marquee-track flex w-max gap-8 whitespace-nowrap font-display text-xl italic text-ink/80">{[...MARQUEE,...MARQUEE].map((m,i)=><span key={i} className="flex items-center gap-8">{m}<span className="text-gold">◆</span></span>)}</div></div>
  {/* COLLECTIONS */}
  <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
    <Reveal><div className="flex flex-wrap items-end justify-between gap-4"><div><Eyebrow>Collections</Eyebrow><h2 className="mt-3 font-display text-5xl font-semibold md:text-6xl">Choose your <span className="italic text-gold-deep">edit</span></h2></div><Link href="/shop" className="font-bold text-gold-deep underline-offset-4 hover:underline">View all products →</Link></div></Reveal>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {COLLECTIONS.map((c,i)=><Reveal key={c.slug} delay={i*80}><Link href={`/collections/${c.slug}`} className="group relative block overflow-hidden rounded-[1.6rem] bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.img} alt={c.name} loading="lazy" className="aspect-[3/4] w-full object-cover object-top opacity-90 transition duration-700 group-hover:scale-105"/>
        <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent"/>
        <span className="absolute bottom-0 p-5 text-ivory"><span className="text-[11px] font-bold uppercase tracking-mega text-gold-light">{c.bn}</span><span className="mt-1 block font-display text-3xl font-semibold">{c.name}</span><span className="mt-1 block text-sm text-ivory/75">{c.blurb}</span></span>
      </Link></Reveal>)}
    </div>
  </section>
  {/* SIGNATURE */}
  <section className="bg-cream/70"><div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
    <Reveal><Eyebrow>Signature pieces</Eyebrow><h2 className="mt-3 font-display text-5xl font-semibold md:text-6xl">The shirts everyone <span className="italic text-gold-deep">asks about</span></h2>
    <p className="mt-3 max-w-2xl text-mute">Real in-store photos, no studio tricks. Prices are demo prices for this preview — the shop confirms real price and size on WhatsApp.</p></Reveal>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{signature.map((p,i)=><Reveal key={p.slug} delay={i*70}><ProductCard p={p}/></Reveal>)}</div>
  </div></section>
  {/* LEATHER / BOXY split */}
  <section className="mx-auto grid max-w-7xl gap-5 px-4 py-16 md:px-6 lg:grid-cols-2">
    <Reveal><div className="relative h-full overflow-hidden rounded-[2rem] bg-ink text-ivory">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/model-bag.webp" alt="RAHMANS in-store styling" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top opacity-55"/>
      <div className="relative flex min-h-[520px] flex-col justify-end p-8"><Eyebrow dark>New arrival</Eyebrow><h2 className="mt-3 font-display text-5xl font-semibold">Leather jackets<br/><span className="italic text-gold-light">have landed</span></h2>
      <p className="mt-3 max-w-md text-ivory/80">December's new arrival, straight from the studio reels. Watch the jacket films below, then ask for your size on WhatsApp.</p>
      <a href={wa("আসসালামু আলাইকুম, লেদার জ্যাকেটের সাইজ ও দাম জানতে চাই।")} target="_blank" rel="noreferrer" className="mt-6 w-max rounded-full bg-gold px-7 py-3.5 font-bold text-ink transition hover:bg-gold-light">Ask on WhatsApp</a></div>
    </div></Reveal>
    <Reveal delay={100}><div className="grid h-full gap-5">
      <div className="overflow-hidden rounded-[2rem] bg-forest p-8 text-ivory"><Eyebrow dark>The boxy edit</Eyebrow><h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Premium solid <span className="italic text-gold-light">boxy-fit</span> shirts</h2>
      <p className="mt-3 text-ivory/80">The fit the page is known for — clean shoulders, easy body, colours for every day of the week.</p>
      <Link href="/collections/shirts" className="mt-5 inline-block rounded-full bg-ivory px-6 py-3 font-bold text-ink transition hover:bg-gold-light">Browse shirts</Link></div>
      <div className="grid grid-cols-2 gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/striped-rack.webp" alt="Striped shirts rack" loading="lazy" className="h-full min-h-[240px] w-full rounded-[2rem] object-cover object-top"/>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/pink-shirts.webp" alt="Pastel shirts in store" loading="lazy" className="h-full min-h-[240px] w-full rounded-[2rem] object-cover object-top"/>
      </div>
    </div></Reveal>
  </section>
  {/* WINTER */}
  <section className="bg-ink text-ivory"><div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
    <Reveal><div className="flex flex-wrap items-end justify-between gap-4"><div><Eyebrow dark>Winter Festival</Eyebrow><h2 className="mt-3 font-display text-5xl font-semibold md:text-6xl">Knits, layered <span className="italic text-gold-light">properly</span></h2></div><Link href="/collections/winter" className="font-bold text-gold-light underline-offset-4 hover:underline">Winter collection →</Link></div></Reveal>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{winter.map((p,i)=><Reveal key={p.slug} delay={i*70}><ProductCard p={p}/></Reveal>)}</div>
  </div></section>
  {/* REELS */}
  <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
    <Reveal><Eyebrow>Watch the studio</Eyebrow><h2 className="mt-3 font-display text-5xl font-semibold md:text-6xl">Straight from <span className="italic text-gold-deep">the reels</span></h2>
    <p className="mt-3 text-mute">Tap a film to watch it here — no need to leave the page.</p></Reveal>
    <div className="mt-10"><ReelsGrid/></div>
  </section>
  {/* PERFUME + STATS */}
  <section className="mx-auto grid max-w-7xl gap-5 px-4 pb-16 md:px-6 lg:grid-cols-[1.2fr_.8fr]">
    <Reveal><div className="relative overflow-hidden rounded-[2rem] bg-coal p-8 text-ivory md:p-10">
      <span aria-hidden className="absolute -right-4 -top-10 select-none font-display text-[11rem] font-bold text-white/[0.05]">R</span>
      <Eyebrow dark>RAHMANS Perfumes & Essentials</Eyebrow><h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Finish the look<br/><span className="italic text-gold-light">with a scent</span></h2>
      <p className="mt-3 max-w-lg text-ivory/75">Decants and full bottles at the Concord Mueen Square outlet — the same studio eye, for fragrance.</p>
      <a href={wa("আসসালামু আলাইকুম, পারফিউম কালেকশন সম্পর্কে জানতে চাই।")} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-gold px-7 py-3.5 font-bold text-ink transition hover:bg-gold-light">Ask for today's perfumes</a>
    </div></Reveal>
    <Reveal delay={100}><div className="grid h-full grid-cols-3 items-center gap-3 rounded-[2rem] bg-cream p-8 text-center">
      {[["4.4K","Followers"],["2","Outlets"],["Always","Open*"]].map(([n,l])=><div key={l}><p className="font-display text-4xl font-bold md:text-5xl">{n}</p><p className="mt-1 text-sm text-mute">{l}</p></div>)}
      <p className="col-span-3 text-xs text-mute">*As listed on the Facebook page — call {BIZ.whatsappDisplay} to confirm your visit time.</p>
    </div></Reveal>
  </section>
  {/* OUTLETS */}
  <section className="bg-cream/70"><div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
    <Reveal><Eyebrow>Visit the studio</Eyebrow><h2 className="mt-3 font-display text-5xl font-semibold md:text-6xl">Two doors in <span className="italic text-gold-deep">Chattogram</span></h2></Reveal>
    <div className="mt-10 grid gap-5 md:grid-cols-2">{BIZ.outlets.map((o,i)=><Reveal key={o.name} delay={i*90}><article className="overflow-hidden rounded-[1.8rem] bg-white shadow-sm ring-1 ring-ink/5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={o.img} alt={o.name} loading="lazy" className="aspect-[16/9] w-full object-cover object-top"/>
      <div className="p-6"><h3 className="font-display text-3xl font-semibold">{o.name}</h3><p className="mt-2 leading-relaxed text-mute">{o.address}</p>
      <div className="mt-4 flex flex-wrap gap-2"><a href={o.map} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-ivory">Open in Maps ↗</a><a href={wa(`আসসালামু আলাইকুম, ${o.name} আউটলেটে আসতে চাই।`)} target="_blank" rel="noreferrer" className="rounded-full px-5 py-2.5 text-sm font-bold ring-1 ring-ink/20">WhatsApp outlet</a></div></div>
    </article></Reveal>)}</div>
  </div></section>
  {/* FAQ */}
  <section className="mx-auto max-w-4xl px-4 py-16 md:px-6">
    <Reveal><Eyebrow>Good to know</Eyebrow><h2 className="mt-3 font-display text-5xl font-semibold">Questions, <span className="italic text-gold-deep">answered</span></h2></Reveal>
    <div className="mt-8 grid gap-3">{FAQS.map(f=><details key={f.q} className="group rounded-2xl bg-white p-5 ring-1 ring-ink/5"><summary className="cursor-pointer list-none font-bold marker:hidden">{f.q}<span className="float-right text-gold-deep transition group-open:rotate-45">＋</span></summary><p className="mt-3 leading-relaxed text-mute">{f.a}</p></details>)}</div>
  </section>
  </>;
}
