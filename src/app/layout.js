import "./globals.css";
import MusicPlayer from "@/components/MusicPlayer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Happy Birthday Bestie ✨",
  description: "A special birthday surprise made with love",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-pink-50 text-gray-800 antialiased">
        <Navbar />
        {children}
        <MusicPlayer />
      </body>
    </html>
  );
}
