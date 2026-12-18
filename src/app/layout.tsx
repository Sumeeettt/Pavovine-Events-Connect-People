import type { ReactNode } from "react";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/montserrat/latin-700.css";
import "@fontsource/roboto/latin-600.css";
import "@fontsource/roboto/latin-400.css";
import "./globals.css";
import "./sections.css";

export const metadata = { title: "Pavonine — Events Connect People", icons: { icon: "/brand/pavonine.png" } };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
