import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Book Verse — A world between the pages",
  description:
    "Enter Book Verse: a literary world of romance, mystery, psychological thrillers and horror, with reviews, recommendations and reading diaries.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
