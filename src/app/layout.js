import { Geist, Geist_Mono } from "next/font/google";
import "./styles/global.css";
import NavBar from "./components/NavBar/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ISS Command Center | Live Tracking",
  description:
    "Sistema de telemetría en tiempo real para la Estación Espacial Internacional",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* LA NAVBAR: Al estar aquí, nunca se desmonta al navegar entre páginas */}
        <NavBar />
        {children}
      </body>
    </html>
  );
}
