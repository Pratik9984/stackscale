import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stack&Scale | Web Development & Digital Marketing",
  description:
    "Custom Next.js websites + SEO strategy built for performance. We turn visitors into paying customers.",
  keywords: [
    "Freelance Web Developer India",
    "Next.js Developer Pune",
    "Digital Marketing Agency",
    "Brand Identity Design",
    "Technical SEO",
    "Web Performance",
    "Stack and Scale",
  ],
  openGraph: {
    title: "Stack&Scale | Built For Performance. Ranked To Win.",
    description:
      "Custom Next.js websites + SEO strategy built for performance. We turn visitors into paying customers.",
    url: "https://yourwebsite.com",
    siteName: "Stack&Scale",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body style={{ margin: 0, padding: 0, background: "#F0EAD8" }}>
        {children}
      </body>
    </html>
  );
}