import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://shoaib-hassan-portfolio.vercel.app/"),
  title: "Shoaib Hassan | Google & Meta Ads Expert",
  description:
    "Performance marketing specialist managing over $1 million in ad spend across Google Ads and Meta Ads. Proven results for ecommerce and lead generation brands.",
  keywords: [
    "Google Ads Expert",
    "Meta Ads Specialist",
    "Facebook Ads Manager",
    "PPC Specialist",
    "Performance Marketing",
    "Shoaib Hassan",
    "Google Ads Consultant",
    "Ecommerce Ads",
    "Lead Generation Ads",
  ],
  openGraph: {
    title: "Shoaib Hassan | Google & Meta Ads Expert",
    description:
      "Performance marketing specialist managing over $1 million in ad spend across Google Ads and Meta Ads.",
    url: "https://shoaib-hassan-portfolio.vercel.app/",
    siteName: "Shoaib Hassan Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shoaib Hassan - Google & Meta Ads Expert",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shoaib Hassan | Google & Meta Ads Expert",
    description:
      "Performance marketing specialist managing over $1 million in ad spend across Google Ads and Meta Ads.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
