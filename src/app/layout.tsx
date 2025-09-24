import type { Metadata } from "next";
import { FrameProvider } from "@farcaster/frame-sdk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Culinary Clicks",
  description: "Share, experience, and learn global recipes live.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <FrameProvider>
          {children}
        </FrameProvider>
      </body>
    </html>
  );
}
