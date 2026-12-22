import Link from "next/link";
import { BIZ, wa } from "@/lib/data";
import { Eyebrow, Reveal, ReelsGrid } from "@/components/ui";
export const metadata={title:"About — RAHMANS The Fashion Studio"};
export default function About(){return <>
<section className="relative overflow-hidden bg-ink text-ivory">
{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/cover.webp" alt="RAHMANS cover" className="absolute inset-0 h-full w-full object-cover opacity-45"/>
<div className="relative mx-auto max-w-7xl px-4 py-24 md:px-6"><Reveal><Eyebrow dark>About the studio</Eyebrow>
<h1 className="mt-3 max-w-3xl font-display text-6xl font-semibold leading-[1.02] md:text-7xl">{BIZ.sloganBn}</h1>
<p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/80">RAHMANS means premium and unique. A Chattogram menswear studio built on boxy-fit shirts, winter knits, leather jackets and an eye for the finishing detail — now across two outlets.</p></Reveal></div></section>
<section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:px-6 lg:grid-cols-2">
<Reveal><div className="grid grid-cols-2 gap-4">
{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/storefront.webp" alt="RAHMANS storefront" loading="lazy" className="arch aspect-[3/4] w-full object-cover object-top"/>
{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/shirts-rack.webp" alt="Shirt wall" loading="lazy" className="mt-10 aspect-[3/4] w-full rounded-[1.6rem] object-cover object-top"/></div></Reveal>
<Reveal delay={100}><Eyebrow>Inside RAHMANS</Eyebrow><h2 className="mt-3 font-display text-5xl font-semibold">A studio, not just <span className="italic text-gold-deep">a shop</span></h2>
<div className="mt-5 grid gap-4 leading-relaxed text-mute">
<p>From premium solid boxy-fit shirts to cable-knit winter layers, every rail is styled in store and shown in real photos and reels — what you see is what is hanging in Chattogram.</p>
<p>The studio also runs RAHMANS Perfumes &amp; Essentials at the Concord Mueen Square outlet, with decants and full bottles to finish the look.</p></div>
<div className="mt-7 grid grid-cols-3 gap-3 text-center">{[["4.4K","Followers"],["2","Outlets"],["30%","Winter, upto"]].map(([n,l])=><div key={l} className="rounded-3xl bg-cream p-5"><p className="font-display text-4xl font-bold">{n}</p><p className="text-sm text-mute">{l}</p></div>)}</div>
<div className="mt-7 flex flex-wrap gap-3"><Link href="/shop" className="rounded-full bg-ink px-7 py-3.5 font-bold text-ivory">Shop now</Link><Link href="/outlets" className="rounded-full px-7 py-3.5 font-bold ring-1 ring-ink/20">Visit an outlet</Link></div></Reveal>
</section>
<section className="bg-ink text-ivory"><div className="mx-auto max-w-7xl px-4 py-16 md:px-6"><Eyebrow dark>From the reels</Eyebrow><h2 className="mb-8 mt-3 font-display text-5xl font-semibold">The studio in <span className="italic text-gold-light">motion</span></h2><ReelsGrid/></div></section>
</>;}
