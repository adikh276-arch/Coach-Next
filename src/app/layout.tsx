import type { Metadata } from "next";
import "./globals.css";
import React, { Suspense } from "react";
import AuthGate from "@/components/AuthGate";

export const metadata: Metadata = {
  title: "MantraCoach",
  description: "Your personal coaching hub for growth, habits, focus, and emotional wellness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="data:," />
        <script src="/coach/env-config.js" defer></script>
      </head>
      <body>
        <Suspense fallback={null}>
          <AuthGate>
            {children}
          </AuthGate>
        </Suspense>
      </body>
    </html>
  );
}
