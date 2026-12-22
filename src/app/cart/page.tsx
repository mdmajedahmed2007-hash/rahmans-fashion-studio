import { CartPage } from "@/components/order";
import { Eyebrow } from "@/components/ui";
export const metadata={title:"Cart — RAHMANS"};
export default function Cart(){return <section className="mx-auto max-w-7xl px-4 py-12 md:px-6"><Eyebrow>Your bag</Eyebrow><h1 className="mb-8 mt-3 font-display text-6xl font-semibold">Cart</h1><CartPage/></section>;}
