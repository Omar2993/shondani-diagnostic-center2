import Link from "next/link";


const departments = {

  cardiology: {

    name: "Cardiology",

    description:
      "Cardiology department provides expert heart care, diagnosis and treatment.",

    services: [
      "ECG Test",
      "Echocardiogram",
      "Heart Consultation",
      "Cardiac Monitoring",
    ],

  },


  neurology: {

    name: "Neurology",

    description:
      "Neurology department specializes in brain and nervous system care.",

    services: [
      "Brain Checkup",
      "Neurological Consultation",
      "MRI Guidance",
      "Nerve Testing",
    ],

  },


  radiology: {

    name: "Radiology",

    description:
      "Radiology department provides advanced imaging services.",

    services: [
      "X-Ray",
      "CT Scan",
      "Ultrasound",
      "MRI Scan",
    ],

  },

};





export default function DepartmentDetails({params}) {


  const department = departments[params.id];



  if(!department){

    return (

      <div className="flex min-h-screen items-center justify-center">

        <h1 className="text-3xl font-bold">
          Department Not Found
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

              {department.name}

            </h1>




            <p className="mt-5 text-gray-600">

              {department.description}

            </p>





            <h2 className="mt-8 text-2xl font-bold">

              Our Services

            </h2>




            <ul className="mt-4 space-y-3">


              {
                department.services.map((service)=>(

                  <li

                    key={service}

                    className="rounded-lg bg-green-50 p-3 text-green-700"

                  >

                    ✓ {service}

                  </li>


                ))
              }


            </ul>





            <button className="mt-8 rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700">

              Book Appointment

            </button>



          </div>


        </div>


      </section>





      <div className="py-10 text-center">


        <Link

          href="/departments"

          className="rounded-lg border border-green-600 px-6 py-3 text-green-700"

        >

          Back To Departments

        </Link>


      </div>



    </main>

  );

}