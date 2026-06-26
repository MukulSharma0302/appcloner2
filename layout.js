import { Geist, Geist_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./components/AuthModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata = {
  title: "1 Tax - MCA, Trademark, GST and Online Legal Services",
  description: "Get all the licenses and registrations required to start your business in India through 1 Tax. One place to register Company, LLP, OPC & more.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><AuthProvider>{children}</AuthProvider></body>
    </html>
  );
}
