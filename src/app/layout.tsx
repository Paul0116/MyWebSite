import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://paulargao.omnexaph.com";
const title = "Paul Christian Argao | Software Engineering Manager";
const description =
  "Portfolio of Paul Christian Argao, an Advanced App Engineering Associate Manager with 8+ years of experience building scalable full-stack and enterprise software.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Paul Christian Argao Portfolio",
  authors: [{ name: "Paul Christian Argao", url: siteUrl }],
  creator: "Paul Christian Argao",
  publisher: "Paul Christian Argao",
  keywords: [
    "Paul Christian Argao",
    "software engineering manager",
    "full stack developer Philippines",
    "enterprise software engineer",
    "React developer",
    "Java microservices",
    "Spring Boot developer",
    "technical project lead",
  ],
  alternates: { canonical: "/" },
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Paul Christian Argao Portfolio",
    locale: "en_PH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
