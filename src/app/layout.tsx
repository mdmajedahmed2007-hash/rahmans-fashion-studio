import type { Metadata } from "next";
import { Cormorant_Garamond, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { Header, Footer, CartDrawer, Floating } from "@/components/chrome";
const display = Cormorant_Garamond({ subsets:["latin"], weight:["500","600","700"], style:["normal","italic"], variable:"--font-display" });
const sans = Hind_Siliguri({ subsets:["latin","bengali"], weight:["400","500","600","700"], variable:"--font-sans" });
export const metadata: Metadata = {
  title: "RAHMANS — The Fashion Studio | Premium Menswear Chattogram",
  description: "রাহমানস মানে প্রিমিয়াম এবং অনন্য। Premium shirts, winter knits, trousers, caps & essentials — two outlets in Chattogram. Order on WhatsApp 01902-037062.",
  icons: { icon: "/images/logo.webp" },
  openGraph: { title:"RAHMANS — The Fashion Studio", description:"Premium menswear in Chattogram. Winter Festival upto 30% discount.", images:["/images/cover.webp"], type:"website" },
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body className={`${display.variable} ${sans.variable} bg-ivory font-sans text-ink antialiased`}>
    <CartProvider><Header/><main>{children}</main><Footer/><CartDrawer/><Floating/></CartProvider>
  </body></html>;
}
