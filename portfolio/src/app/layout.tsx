import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";


export const metadata: Metadata = {
  title: "Moji Portfolio",
  description: "Personal portfolio and software engineering projects.",
};

type TRootLayoutProps = Readonly<{children: ReactNode;}>;

export default function RootLayout({children,}: TRootLayoutProps) {
  return (
    <html lang="en" dir="ltr">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}