import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "AbdulCinema | Discover Your Next Favorite Movie",
  description:
    "AbdulCinema - Jelajahi dunia film, temukan cerita, dan nikmati pengalaman sinematik.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />

        <main className="site-main">{children}</main>

        <footer className="site-footer">
          © 2026 AbdulCinema. Discover Movies. Explore Stories.
        </footer>
      </body>
    </html>
  );
}
