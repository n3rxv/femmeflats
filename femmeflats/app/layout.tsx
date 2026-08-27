import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FemmeFlats — Find Your People, Find Your Place",
  description: "Female-only flatmate matching. Verified profiles, real preferences, zero compromises.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Flag glyphs. Windows and most Linux desktops ship no flag font, so a
            regional-indicator pair renders as the letter pair instead. Google
            serves the flags as their own unicode-range slice, so this is only
            fetched where the system font can't draw them. It lives here rather
            than as an @import in globals.css, which the bundler drops. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- that rule
            is for the pages router; in a root layout this applies to every
            route, which the built HTML confirms. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Color+Emoji&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
