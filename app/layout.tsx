import type { Metadata } from "next";
import "./globals.css";
import "./extra.css";
import "./friendly.css";
import "./reveal.css";
import "./office.css";
import "./coloring.css";
import "./birthday.css";
import "./story-gift.css";
import "./atelier.css";
import "./cosmic.css";
import "./offers.css";
import "./colani.css";
import "./power-animal.css";
import "./coffee.css";
import "./moonlit.css";
import "./silver-moon-logo.css";
export const metadata: Metadata = {title:{default:"Mystery Tarot Card | A story in every sealed card",template:"%s | Mystery Tarot Card"},description:"Collect a card, send a wish, and open a story. Explore the Mystery Club, imaginative tarot decks, and birthday gifts.",icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body className="colani-theme">{children}</body></html>}
