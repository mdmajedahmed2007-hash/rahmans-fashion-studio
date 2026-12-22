import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink:"#0d0b08", coal:"#171310", smoke:"#241d16", ivory:"#faf6ec", cream:"#f1e8d5", sand:"#e2d3b2", gold:{DEFAULT:"#c39a3b",light:"#e3c87e",deep:"#96701f"}, forest:"#173d31", mute:"#77694f" },
    fontFamily: { display:["var(--font-display)","serif"], sans:["var(--font-sans)","system-ui","sans-serif"] },
    letterSpacing:{mega:"0.34em"},
  }},
  plugins:[],
} satisfies Config;
