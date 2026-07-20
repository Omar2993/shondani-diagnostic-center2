import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { LanguageProvider } from "./context/LanguageContext";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata = {

  title: "Shondani Diagnostic Center",

  description:
    "Shondani Diagnostic Center provides trusted diagnostic tests, doctor consultation and healthcare services.",

  keywords: [
    "Diagnostic Center",
    "Medical Test",
    "Doctors",
    "Healthcare",
    "Bangladesh",
  ],

};




export default function RootLayout({ children }) {


  return (

    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >

      <body className="flex min-h-screen flex-col">


        <LanguageProvider>


          <Navbar />


          <main className="flex-1">

            {children}

          </main>


          <Footer />


        </LanguageProvider>



      </body>


    </html>

  );

}