import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/mutual-components/Navbar";
import Footer from "@/mutual-components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "SongLume AI Music Generator | Create Original Songs",
  description:
    "Turn your ideas, lyrics, and audio into original songs with SongLume's AI music generator.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
