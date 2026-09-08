import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Mudathir Tijani — Full-Stack & AI Developer",
  description:
    "Full-stack developer building complete digital products with AI customer support, content generation, and intelligent workflows. Explore work by Mudathir Tijani.",
  openGraph: {
    title: "Mudathir Tijani — Full-Stack & AI Developer",
    description:
      "Thoughtful interfaces. Powerful systems. AI that does real work.",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
