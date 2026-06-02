import { Libre_Caslon_Text, Manrope } from "next/font/google";
import "./globals.css";

const libreCaslon = Libre_Caslon_Text({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-libre",
  display: "swap",
});

const manrope = Manrope({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "Muhammad Rafliyanto, M.Pd. | Educator & Community Leader",
  description: "Bridging Islamic Education with Academic & Research Excellence. Alumnus of University of Muhammadiyah Malang (UMM), Journal Editor at KABILAH, Founder of Insan Madani Library.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${libreCaslon.variable} ${manrope.variable} scroll-smooth`}
    >
      <head>
        {/* Material Symbols Outlined stylesheet */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
      </head>
      <body className="bg-surface text-on-surface font-body-md overflow-x-hidden min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
