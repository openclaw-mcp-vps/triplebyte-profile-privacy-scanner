import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevPrivacyScan – Scan for Exposed Developer Profiles",
  description:
    "Monitor when your developer profile becomes public on recruiting platforms without your consent. Get instant email alerts."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="d0113c9e-3474-4d2c-9a88-1955bee9ad98"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
