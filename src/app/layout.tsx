import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Untraveled | Cinematic Travel Stories",
  description:
    "Wherever the road may lead, explore the unknown. Cinematic travel vlogs, hidden stories, and unforgettable journeys from places beyond the usual path.",
  keywords: [
    "travel vlogger",
    "cinematic travel",
    "hidden destinations",
    "travel stories",
    "YouTube travel",
    "The Untraveled",
  ],
  openGraph: {
    title: "The Untraveled | Cinematic Travel Stories",
    description:
      "Wherever the road may lead, explore the unknown. Cinematic travel vlogs and hidden stories.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
