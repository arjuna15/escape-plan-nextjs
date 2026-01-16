import type { Metadata } from "next";
import "./globals.css";
import QueryProvider from "@/lib/react-query/QueryProvider";

export const metadata: Metadata = {
  title: "Escape Plan | Nature First OTA",
  description: "Glamping & nature stays",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/style.css" />
        <link rel="stylesheet" href="/datepicker.css" />
        <link rel="stylesheet" href="/enhanced-styles.css" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.7.1/dist/leaflet.css"
        />
      </head>
      <body>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
