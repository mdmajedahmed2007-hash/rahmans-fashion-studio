import { Suspense } from "react";
import { SuccessClient } from "@/components/order";
export const metadata={title:"Order ready — RAHMANS"};
export default function Success(){return <section className="mx-auto max-w-7xl px-4 md:px-6"><Suspense><SuccessClient/></Suspense></section>;}
