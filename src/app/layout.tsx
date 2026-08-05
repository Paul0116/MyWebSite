import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paul Christian Argao — Portfolio",
  description:
    "Paul Christian Argao — Advanced App Engineering Associate Manager. Portfolio showcasing 8+ years of experience across full-stack and enterprise engineering.",
  openGraph: {
    title: "Paul Christian Argao — Portfolio",
    description:
      "Paul Christian Argao — Advanced App Engineering Associate Manager. Portfolio showcasing 8+ years of experience across full-stack and enterprise engineering.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paul Christian Argao — Portfolio",
    description:
      "Paul Christian Argao — Advanced App Engineering Associate Manager. Portfolio showcasing 8+ years of experience across full-stack and enterprise engineering.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
