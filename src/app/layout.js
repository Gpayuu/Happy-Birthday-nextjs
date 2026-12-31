import "./globals.css";
import Navbar from "@/components/Navbar";
import MusicPlayer from "@/components/MusicPlayer";

export const metadata = {
  title: "Happy Birthday Bitto ✨",
  description: "A special birthday surprise made with love",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className="min-h-screen w-full overflow-x-hidden bg-pink-50 pb-24 text-gray-800 antialiased">
        <Navbar />
        {children}
        <MusicPlayer />
      </body>
    </html>
  );
}
