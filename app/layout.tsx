import type { Metadata, Viewport } from "next";
import { SmoothScroll } from "@/components/smooth-scroll";
import { studio } from "@/lib/aurek";
import "./globals.css";

const title = "Rajesh — Independent Designer & Creative Portfolio";
const description =
  "Independent designer crafting brands, websites and motion for founders and studios who care about the details.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rajeshcodes.in"),
  title,
  description,
  applicationName: "Rajesh",
  authors: [{ name: "Rajesh", url: "https://www.rajeshcodes.in" }],
  keywords: ["Rajesh", "independent designer", "brand identity", "web design", "motion"],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "https://www.rajeshcodes.in",
    siteName: "Rajesh",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Rajesh",
  url: "https://www.rajeshcodes.in",
  email: studio.email,
  telephone: "+919129874494",
  description,
  areaServed: "Worldwide",
  image: "https://www.rajeshcodes.in/opengraph-image",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
