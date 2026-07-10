import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "O GLOBO — Assine",
    template: "%s | O GLOBO",
  },
  description:
    "Kit de landing pages de assinatura do jornal O GLOBO — protótipo de conversão.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "window.dataLayer=window.dataLayer||[];",
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
