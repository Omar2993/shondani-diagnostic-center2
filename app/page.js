"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";


export default function Home() {


  const [search, setSearch] = useState("");

  const { text } = useLanguage();



  const items = [

    {
      name: "Dr. Rahman - Cardiologist",
      link: "/doctors",
    },

    {
      name: "Dr. Ahmed - Medicine Specialist",
      link: "/doctors",
    },

    {
      name: "Dr. Karim - Neurologist",
      link: "/doctors",
    },

    {
      name: "Cardiology Department",
      link: "/departments",
    },

    {
      name: "Neurology Department",
      link: "/departments",
    },

    {
      name: "Radiology Department",
      link: "/departments",
    },

    {
      name: "CBC Blood Test",
      link: "/tests",
    },

    {
      name: "MRI Scan",
      link: "/tests",
    },

    {
      name: "X-Ray",
      link: "/tests",
    },

    {
      name: "Ultrasound",
      link: "/tests",
    },

  ];




  const results = items.filter((item)=>

    item.name
      .toLowerCase()
      .includes(search.toLowerCase())

  );





  return (

    <main>



      {/* Hero */}

      <section className="bg-green-50">


        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:grid-cols-2">


          <div>


            <h1 className="text-4xl font-bold text-green-700 md:text-6xl">

              {text.heroTitle}

            </h1>




            <p className="mt-5 text-lg text-gray-600">

              {text.heroDescription}

            </p>





            <Link

              href="/tests"

              className="mt-8 inline-block rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"

            >

              {text.tests}

            </Link>



          </div>





          <div>


            <img

              src="/images/hospital.jpg"

              alt="Hospital"

              className="rounded-2xl shadow-xl"

            />


          </div>




        </div>


      </section>








      {/* Search */}


      <section className="py-10">


        <div className="mx-auto max-w-3xl px-4">


          <input


            type="text"


            value={search}


            onChange={(e)=>setSearch(e.target.value)}


            placeholder="Search doctors, tests, departments..."


            className="w-full rounded-xl border px-5 py-4 shadow-sm outline-none focus:border-green-600"


          />






          {

            search && (


              <div className="mt-4 rounded-xl border bg-white p-5 shadow">



                {

                  results.length > 0 ?


                  results.map((item)=>(


                    <Link


                      href={item.link}


                      key={item.name}


                      className="block border-b py-3 text-green-700 hover:bg-green-50"


                    >


                      {item.name}


                    </Link>


                  ))



                  :



                  (

                    <p className="text-gray-500">

                      No result found

                    </p>

                  )



                }



              </div>


            )


          }



        </div>


      </section>








      {/* Statistics */}


      <section className="py-10">


        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 md:grid-cols-4">


          {


            [

              ["50+","Doctors"],

              ["15+","Departments"],

              ["300+","Tests"],

              ["10000+","Patients"],


            ].map((item)=>(


              <div

                key={item[1]}

                className="rounded-xl bg-green-50 p-6 text-center"


              >


                <h2 className="text-3xl font-bold text-green-700">

                  {item[0]}

                </h2>



                <p className="mt-2 text-gray-600">

                  {item[1]}

                </p>



              </div>



            ))


          }


        </div>


      </section>








      {/* Services */}


      <section className="py-16">


        <div className="mx-auto max-w-7xl px-4">


          <h2 className="mb-10 text-center text-3xl font-bold">

            {text.services}

          </h2>





          <div className="grid gap-6 md:grid-cols-3">


            {


              [

                text.doctors,

                text.tests,

                text.departments,


              ].map((service)=>(


                <div


                  key={service}


                  className="rounded-xl border p-6 shadow-sm hover:shadow-lg"


                >


                  <h3 className="text-xl font-bold text-green-700">

                    {service}

                  </h3>



                  <p className="mt-3 text-gray-600">

                    {text.whyDescription}

                  </p>



                </div>



              ))


            }



          </div>


        </div>


      </section>








      {/* Why Choose Us */}


      <section className="bg-green-50 py-16">


        <div className="mx-auto max-w-7xl px-4">


          <h2 className="mb-10 text-center text-3xl font-bold">


            {text.whyChoose}


          </h2>




          <div className="grid gap-6 md:grid-cols-3">


            {


              [

                "Accurate Reports",

                "Experienced Doctors",

                "Advanced Equipment",


              ].map((item)=>(


                <div


                  key={item}


                  className="rounded-xl bg-white p-6 shadow"


                >


                  <h3 className="text-xl font-bold text-green-700">

                    {item}

                  </h3>



                  <p className="mt-3 text-gray-600">

                    {text.whyDescription}

                  </p>



                </div>


              ))


            }



          </div>


        </div>


      </section>








      {/* CTA */}


      <section className="bg-green-700 py-16 text-center text-white">


        <h2 className="text-3xl font-bold">


          {text.heroTitle}


        </h2>



        <p className="mt-3">


          {text.heroDescription}


        </p>



      </section>




    </main>

  );

}