import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata = {
  metadataBase: new URL("https://singam-homestay-adventure.vercel.app"),
  title: "Singam Homestay Adventure | Homestay, Party Hall & Adventure Stay in Padubidri",
  description:
    "Book Singam Homestay Adventure in Padubidri for comfortable rooms, swimming pool, party hall, water adventure activities, and a peaceful weekend getaway near Blue Flag Beach Road.",
  openGraph: {
    title: "Singam Homestay Adventure",
    description:
      "Premium homestay, poolside relaxation, party hall and adventure stay near Blue Flag Beach Road, Padubidri.",
    images: ["/images/hero.png"],
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} bg-shell text-ink antialiased`}>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
