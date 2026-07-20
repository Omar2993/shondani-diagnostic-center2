"use client";

import { useLanguage } from "@/app/context/LanguageContext";


export default function Footer() {


  const { language } = useLanguage();



  const content = {


    EN: {

      title: "Shondani Diagnostic Center",

      description:
        "Trusted diagnostic tests and healthcare services.",

      quick: "Quick Links",

      contact: "Contact",

      address:
        "Dhaka, Bangladesh",

      rights:
        "All Rights Reserved.",

    },



    BN: {

      title: "শন্দনী ডায়াগনস্টিক সেন্টার",

      description:
        "বিশ্বস্ত ডায়াগনস্টিক পরীক্ষা ও স্বাস্থ্যসেবা।",

      quick: "গুরুত্বপূর্ণ লিংক",

      contact: "যোগাযোগ",

      address:
        "ঢাকা, বাংলাদেশ",

      rights:
        "সর্বস্বত্ব সংরক্ষিত।",

    },


  };



  const text = content[language];




  return (


    <footer className="bg-green-700 py-10 text-white">


      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-3">



        <div>


          <h2 className="text-2xl font-bold">

            {text.title}

          </h2>


          <p className="mt-3 text-green-100">

            {text.description}

          </p>


        </div>






        <div>


          <h3 className="text-xl font-bold">

            {text.quick}

          </h3>


          <ul className="mt-3 space-y-2">


            <li>Home</li>

            <li>Doctors</li>

            <li>Tests</li>

            <li>Contact</li>


          </ul>


        </div>







        <div>


          <h3 className="text-xl font-bold">

            {text.contact}

          </h3>


          <p className="mt-3">

            {text.address}

          </p>


        </div>




      </div>






      <div className="mt-8 border-t border-green-500 pt-5 text-center">


        © {new Date().getFullYear()} {text.rights}


      </div>




    </footer>


  );

}