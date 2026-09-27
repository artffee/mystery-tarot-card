import type { Metadata } from "next";
import "./globals.css";
import "./extra.css";
import "./friendly.css";
import "./reveal.css";
import "./office.css";
import "./coloring.css";
import "./birthday.css";
import "./story-gift.css";
export const metadata: Metadata = {title:{default:"Mystery Tarot Card | A little mystery, delivered",template:"%s | Mystery Tarot Card"},description:"Sealed tarot cards to collect, gift, and discover. Explore the Mystery Club, imaginative decks, and personalized event cards.",icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
