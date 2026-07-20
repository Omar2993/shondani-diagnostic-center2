import Link from "next/link";


const tests = {


  cbc: {

    name: "Complete Blood Count (CBC)",

    category: "Blood Test",

    price: "500৳",

    description:
      "CBC test checks different blood components and helps detect various health conditions.",

    preparation:
      "No special preparation is required. Follow doctor instructions if needed.",

  },



  mri: {

    name: "MRI Scan",

    category: "Imaging",

    price: "5000৳",

    description:
      "MRI provides detailed images of internal body structures using advanced technology.",

    preparation:
      "Remove metal objects and follow center instructions before the scan.",

  },



  xray: {

    name: "X-Ray",

    category: "Radiology",

    price: "800৳",

    description:
      "X-Ray is used for examining bones and internal structures.",

    preparation:
      "Usually no special preparation is needed.",

  },



  ultrasound: {

    name: "Ultrasound",

    category: "Imaging",

    price: "1200৳",

    description:
      "Ultrasound uses sound waves to create images of internal organs.",

    preparation:
      "Preparation depends on the type of ultrasound.",

  },


};






export default function TestDetails({params}) {


  const test = tests[params.id];



  if(!test){


    return (

      <div className="flex min-h-screen items-center justify-center">

        <h1 className="text-3xl font-bold">
          Test Not Found
        </h1>

      </div>

    );

  }





  return (

    <main>



      <section className="bg-green-50 py-16">


        <div className="mx-auto max-w-5xl px-4">


          <div className="rounded-2xl bg-white p-8 shadow">



            <h1 className="text-4xl font-bold text-green-700">

              {test.name}

            </h1>




            <p className="mt-4 text-xl">

              Category: {test.category}

            </p>




            <p className="mt-3 text-xl font-bold">

              Price: {test.price}

            </p>





            <p className="mt-6 text-gray-600">

              {test.description}

            </p>





            <h2 className="mt-8 text-2xl font-bold">

              Preparation

            </h2>



            <p className="mt-3 rounded-lg bg-green-50 p-4 text-gray-700">

              {test.preparation}

            </p>





            <button className="mt-8 rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700">

              Book Test

            </button>



          </div>


        </div>


      </section>






      <div className="py-10 text-center">


        <Link

          href="/tests"

          className="rounded-lg border border-green-600 px-6 py-3 text-green-700"

        >

          Back To Tests

        </Link>


      </div>



    </main>

  );

}