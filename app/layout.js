import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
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
      <body className={`${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
