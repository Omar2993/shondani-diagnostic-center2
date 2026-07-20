"use client";

import { createContext, useContext, useState } from "react";


const LanguageContext = createContext();



export function LanguageProvider({ children }) {


  const [language, setLanguage] = useState("EN");



  const toggleLanguage = () => {

    setLanguage((prev) => 
      prev === "EN" ? "BN" : "EN"
    );

  };



  const text = {


    EN: {

      home: "Home",
      about: "About",
      doctors: "Doctors",
      departments: "Departments",
      tests: "Tests",
      contact: "Contact",

      heroTitle: "Shondani Diagnostic Center",

      heroDescription:
        "Trusted diagnostic tests, doctor consultation and healthcare services.",

      services: "Our Services",

      whyChoose: "Why Choose Us",

      doctorService:
        "Experienced doctors for better healthcare.",

      testService:
        "Advanced diagnostic tests with accurate reports.",

      departmentService:
        "Specialized healthcare departments.",

      whyDescription:
        "Modern equipment, experienced professionals and trusted healthcare services.",

    },



    BN: {

      home: "হোম",
      about: "আমাদের সম্পর্কে",
      doctors: "ডাক্তার",
      departments: "বিভাগসমূহ",
      tests: "পরীক্ষা",
      contact: "যোগাযোগ",

      heroTitle: "শন্দনী ডায়াগনস্টিক সেন্টার",

      heroDescription:
        "বিশ্বস্ত ডায়াগনস্টিক পরীক্ষা, ডাক্তার পরামর্শ এবং স্বাস্থ্যসেবা।",

      services: "আমাদের সেবাসমূহ",

      whyChoose: "কেন আমাদের বেছে নেবেন",

      doctorService:
        "উন্নত চিকিৎসার জন্য অভিজ্ঞ ডাক্তার।",

      testService:
        "নির্ভুল রিপোর্টের জন্য আধুনিক পরীক্ষা ব্যবস্থা।",

      departmentService:
        "বিশেষায়িত স্বাস্থ্যসেবা বিভাগ।",

      whyDescription:
        "আধুনিক যন্ত্রপাতি, অভিজ্ঞ চিকিৎসক এবং বিশ্বস্ত স্বাস্থ্যসেবা।",

    },


  };




  return (

    <LanguageContext.Provider

      value={{
        language,
        toggleLanguage,
        text: text[language],
      }}

    >

      {children}

    </LanguageContext.Provider>

  );

}





export function useLanguage(){

  return useContext(LanguageContext);

}