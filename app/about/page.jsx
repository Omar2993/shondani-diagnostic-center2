"use client";

import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";


export default function Home() {


  const { text } = useLanguage();



  return (

    <main>



      {/* Hero Section */}

      <section className="bg-green-50 py-20">


        <div className="mx-auto max-w-7xl px-4 text-center">


          <h1 className="text-4xl font-bold text-green-700 md:text-6xl">

            {text.heroTitle}

          </h1>



          <p className="mx-auto mt-5 max-w-2xl text-gray-600">

            {text.heroDescription}

          </p>




          <Link

            href="/doctors"

            className="mt-8 inline-block rounded-lg bg-green-600 px-7 py-3 text-white hover:bg-green-700"

          >

            {text.doctors}

          </Link>



        </div>


      </section>







      {/* Services */}


      <section className="py-16">


        <div className="mx-auto max-w-7xl px-4">


          <h2 className="text-center text-3xl font-bold text-green-700">

            {text.services}

          </h2>





          <div className="mt-10 grid gap-8 md:grid-cols-3">



            <div className="rounded-xl border p-6 text-center shadow-sm">

              <h3 className="text-xl font-bold">

                {text.doctors}

              </h3>

              <p className="mt-3 text-gray-600">

                Experienced doctors for better healthcare.

              </p>

            </div>






            <div className="rounded-xl border p-6 text-center shadow-sm">

              <h3 className="text-xl font-bold">

                {text.tests}

              </h3>

              <p className="mt-3 text-gray-600">

                Advanced diagnostic tests with accurate reports.

              </p>

            </div>







            <div className="rounded-xl border p-6 text-center shadow-sm">

              <h3 className="text-xl font-bold">

                {text.departments}

              </h3>

              <p className="mt-3 text-gray-600">

                Specialized healthcare departments.

              </p>

            </div>



          </div>


        </div>


      </section>







      {/* Why Choose Us */}


      <section className="bg-green-700 py-16 text-center text-white">


        <div className="mx-auto max-w-5xl px-4">


          <h2 className="text-3xl font-bold">

            {text.whyChoose}

          </h2>



          <p className="mt-5">

            Modern equipment, experienced professionals and trusted services.

          </p>


        </div>


      </section>



    </main>

  );

}