import Link from "next/link";
export default function NotFound(){return <section className="mx-auto max-w-3xl px-4 py-24 text-center">
<p className="font-display text-8xl font-bold text-gold-deep">404</p><h1 className="mt-3 font-display text-4xl font-semibold">This rail is empty</h1>
<p className="mt-3 text-mute">The page you are looking for is not in the studio.</p>
<Link href="/shop" className="mt-7 inline-block rounded-full bg-ink px-8 py-3.5 font-bold text-ivory">Shop the collection</Link></section>;}
