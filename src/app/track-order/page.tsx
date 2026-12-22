import { TrackClient } from "@/components/order";
import { Eyebrow } from "@/components/ui";
export const metadata={title:"Track order — RAHMANS"};
export default function Track(){return <section className="mx-auto max-w-7xl px-4 py-12 md:px-6"><div className="text-center"><Eyebrow>Order status</Eyebrow><h1 className="mb-8 mt-3 font-display text-6xl font-semibold">Track your order</h1></div><TrackClient/></section>;}
