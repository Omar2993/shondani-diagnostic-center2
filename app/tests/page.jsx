import Link from "next/link";


export default function TestsPage() {


  const tests = [


    {
      id: "cbc",
      name: "Complete Blood Count (CBC)",
      category: "Blood Test",
      price: "500৳",
      icon: "🩸",
    },


    {
      id: "mri",
      name: "MRI Scan",
      category: "Imaging",
      price: "5000৳",
      icon: "🧠",
    },


    {
      id: "xray",
      name: "X-Ray",
      category: "Radiology",
      price: "800৳",
      icon: "🩻",
    },


    {
      id: "ultrasound",
      name: "Ultrasound",
      category: "Imaging",
      price: "1200৳",
      icon: "🔍",
    },


    {
      id: "blood-sugar",
      name: "Blood Sugar Test",
      category: "Diabetes Test",
      price: "300৳",
      icon: "🧪",
    },


  ];





  return (

    <main>



      {/* Header */}

      <section className="bg-green-50 py-20">


        <div className="mx-auto max-w-7xl px-4 text-center">


          <h1 className="text-4xl font-bold text-green-700 md:text-5xl">

            Diagnostic Tests

          </h1>




          <p className="mt-5 text-gray-600">

            Get accurate reports with advanced diagnostic technology.

          </p>


        </div>


      </section>






      {/* Search */}

      <section className="py-10">


        <div className="mx-auto max-w-3xl px-4">


          <input

            type="text"

            placeholder="Search diagnostic test..."

            className="w-full rounded-xl border px-5 py-4 shadow-sm outline-none focus:border-green-600"

          />


        </div>


      </section>






      {/* Test Cards */}


      <section className="pb-16">


        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3">



          {

            tests.map((test)=>(



              <div

                key={test.id}

                className="rounded-2xl border bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-lg"

              >




                <div className="text-5xl">

                  {test.icon}

                </div>





                <h2 className="mt-5 text-xl font-bold">

                  {test.name}

                </h2>





                <p className="mt-3 text-green-600">

                  {test.category}

                </p>





                <p className="mt-2 text-gray-600">

                  Price: {test.price}

                </p>







                <Link

                  href={`/tests/${test.id}`}

                  className="mt-6 inline-block rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700"

                >

                  View Details

                </Link>




              </div>



            ))

          }



        </div>


      </section>






      {/* CTA */}


      <section className="bg-green-700 py-14 text-center text-white">


        <h2 className="text-3xl font-bold">

          Need A Diagnostic Test?

        </h2>


        <p className="mt-3">

          Contact us for booking and information.

        </p>


      </section>



    </main>

  );

}