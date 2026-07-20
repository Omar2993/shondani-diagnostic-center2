"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";


export default function Navbar() {


  const [open, setOpen] = useState(false);


  const { language, toggleLanguage, text } = useLanguage();




  return (

    <header className="border-b bg-white">


      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">


        {/* Logo */}

        <Link
          href="/"
          className="text-2xl font-bold text-green-700"
        >

          Shondani
          <span className="text-green-500">
            Diagnostic
          </span>

        </Link>






        {/* Desktop Menu */}

        <div className="hidden items-center gap-6 md:flex">


          <Link href="/">
            {text.home}
          </Link>


          <Link href="/about">
            {text.about}
          </Link>


          <Link href="/doctors">
            {text.doctors}
          </Link>


          <Link href="/departments">
            {text.departments}
          </Link>


          <Link href="/tests">
            {text.tests}
          </Link>


          <Link href="/contact">
            {text.contact}
          </Link>




          <button

            onClick={toggleLanguage}

            className="rounded-lg border border-green-600 px-4 py-2 text-green-700"

          >

            {language === "EN" ? "বাংলা" : "English"}

          </button>



        </div>







        {/* Mobile Menu Button */}


        <button

          onClick={() => setOpen(!open)}

          className="rounded-lg bg-green-600 px-4 py-2 text-white md:hidden"

        >

          ☰

        </button>



      </nav>








      {/* Mobile Menu */}


      {
        open && (

          <div className="flex flex-col gap-4 border-t px-4 py-5 md:hidden">


            <Link href="/" onClick={()=>setOpen(false)}>
              {text.home}
            </Link>


            <Link href="/about" onClick={()=>setOpen(false)}>
              {text.about}
            </Link>


            <Link href="/doctors" onClick={()=>setOpen(false)}>
              {text.doctors}
            </Link>


            <Link href="/departments" onClick={()=>setOpen(false)}>
              {text.departments}
            </Link>


            <Link href="/tests" onClick={()=>setOpen(false)}>
              {text.tests}
            </Link>


            <Link href="/contact" onClick={()=>setOpen(false)}>
              {text.contact}
            </Link>




            <button

              onClick={toggleLanguage}

              className="rounded-lg border border-green-600 px-4 py-2 text-green-700"

            >

              {language === "EN" ? "বাংলা" : "English"}

            </button>



          </div>


        )
      }



    </header>

  );

}