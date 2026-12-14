import { Unbounded, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Preloader from "@/components/providers/Preloader";
import { BookCallProvider } from "@/components/contact/BookCall";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Aiza Shafqat — Frontend Developer & UI/UX Designer",
  description:
    "Responsive, accessible web apps in React and Next.js — designed in Figma, built for users.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Preloader />
        <SmoothScroll>
          <BookCallProvider>
            {/* <Header /> */}
            <main className="flex-1">{children}</main>
            <Footer />
          </BookCallProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
