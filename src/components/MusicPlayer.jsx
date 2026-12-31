import "./globals.css";
import MusicPlayer from "@/components/MusicPlayer";

export const metadata = {
  title: "Happy Birthday Bestie ✨",
  description: "A special birthday surprise made with love",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen w-full overflow-x-hidden bg-pink-50 pb-24 text-gray-800 antialiased">
        {children}
        <MusicPlayer />
      </body>
    </html>
  );
}
