import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Hotel Redline - Luxury, Comfort, Convenience',
  description: 'Experience an unforgettable stay at Hotel Redline. Combining luxury, comfort, and strategic location for business and leisure travelers in Islamabad.',
  keywords: ["hotel, luxury, comfort, Islamabad, Redline, rooms, booking, accommodation, travel"],
  openGraph: {
    "title": "Hotel Redline - Luxury, Comfort, Convenience",
    "description": "Experience an unforgettable stay at Hotel Redline. Combining luxury, comfort, and strategic location for business and leisure travelers in Islamabad.",
    "url": "https://www.hotelredline.com",
    "siteName": "Hotel Redline",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/two-professionals-review-notes-laptop-creating-buisness-meeting-lounge-area-luxury-hotel-international-representatives-attend-important-conference-share-experiences_482257-68043.jpg",
        "alt": "Luxurious Hotel Lobby"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Hotel Redline - Luxury, Comfort, Convenience",
    "description": "Experience an unforgettable stay at Hotel Redline. Combining luxury, comfort, and strategic location for business and leisure travelers in Islamabad.",
    "images": [
      "http://img.b2bpic.net/free-photo/two-professionals-review-notes-laptop-creating-buisness-meeting-lounge-area-luxury-hotel-international-representatives-attend-important-conference-share-experiences_482257-68043.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
