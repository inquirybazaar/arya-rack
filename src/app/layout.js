
import { Urbanist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileStickyNav from "@/components/MobileStickyNav";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Display Rack Manufacturer in India",
  description:
    "Manufacturer and supplier of retail display racks, supermarket racks, grocery racks, shop display racks and commercial shelving solutions.",
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://displayrackmanufacturer.co.in/#organization",
      "name": "Arya Insulation Pvt Ltd",
      "url": "https://displayrackmanufacturer.co.in/",
      "description":
        "Manufacturer and supplier of retail display racks, supermarket racks, grocery racks, shop display racks and commercial shelving solutions."
    },
    {
      "@type": "WebSite",
      "@id": "https://displayrackmanufacturer.co.in/#website",
      "url": "https://displayrackmanufacturer.co.in/",
      "name": "Display Rack Manufacturer",
      "publisher": {
        "@id": "https://displayrackmanufacturer.co.in/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "WebPage",
      "@id": "https://displayrackmanufacturer.co.in/#webpage",
      "url": "https://displayrackmanufacturer.co.in/",
      "name": "Display Rack Manufacturer in India",
      "isPartOf": {
        "@id": "https://displayrackmanufacturer.co.in/#website"
      },
      "about": {
        "@id": "https://displayrackmanufacturer.co.in/#organization"
      },
      "inLanguage": "en-IN"
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${urbanist.variable} h-full antialiased`}>
      <head>
        <link rel="canonical" href="https://displayrackmanufacturer.co.in/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      </head>

      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
        <MobileStickyNav />
      </body>
    </html>
  );
}
