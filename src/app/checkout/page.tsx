import { CheckoutForm } from "@/components/order";
import { Eyebrow } from "@/components/ui";
export const metadata={title:"Checkout — RAHMANS"};
export default function Checkout(){return <section className="mx-auto max-w-7xl px-4 py-12 md:px-6"><Eyebrow>Almost there</Eyebrow><h1 className="mb-8 mt-3 font-display text-6xl font-semibold">Checkout</h1><CheckoutForm/></section>;}
