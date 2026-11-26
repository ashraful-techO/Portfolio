import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/lib/data";
import { Figtree } from "next/font/google";
import { cn } from "@/lib/utils";
import { Suspense } from "react";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'){document.documentElement.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`;

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.tagline,

  openGraph: {
    title: "MD. ASHRAFUL ISLAM",
    description: "Junior Frontend Developer.",
    siteName: "Portfolio Website",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Md Ashraful Islam",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Zaynax Health Admin Dashboard",
    description: "Manage healthcare operations with ease.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense>
      <html
        lang="en"
        suppressHydrationWarning
        className={cn("font-sans", figtree.variable)}
      >
        <body>
          <script dangerouslySetInnerHTML={{ __html: themeScript }} />
          {children}
        </body>
      </html>
    </Suspense>
  );
}
