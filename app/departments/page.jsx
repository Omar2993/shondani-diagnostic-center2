import Link from "next/link";


export default function DepartmentsPage() {


  const departments = [

    {
      id: "cardiology",
      name: "Cardiology",
      icon: "❤️",
      description:
        "Heart related diagnosis and treatment with expert cardiologists.",
    },


    {
      id: "neurology",
      name: "Neurology",
      icon: "🧠",
      description:
        "Advanced care for brain and nervous system related problems.",
    },


    {
      id: "radiology",
      name: "Radiology",
      icon: "🩻",
      description:
        "Modern imaging services including X-Ray, CT Scan and Ultrasound.",
    },


    {
      id: "pathology",
      name: "Pathology",
      icon: "🔬",
      description:
        "Accurate laboratory testing and medical reports.",
    },


    {
      id: "medicine",
      name: "Medicine",
      icon: "🩺",
      description:
        "General medicine consultation and healthcare support.",
    },


    {
      id: "orthopedics",
      name: "Orthopedics",
      icon: "🦴",
      description:
        "Bone, joint and muscle related medical services.",
    },


  ];





  return (

    <main>



      {/* Header */}

      <section className="bg-green-50 py-20">


        <div className="mx-auto max-w-7xl px-4 text-center">


          <h1 className="text-4xl font-bold text-green-700 md:text-5xl">

            Our Departments

          </h1>



          <p className="mt-5 text-gray-600">

            Explore our specialized healthcare departments.

          </p>


        </div>


      </section>






      {/* Cards */}


      <section className="py-16">


        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3">



          {
            departments.map((department)=>(


              <div

                key={department.id}

                className="rounded-2xl border bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-lg"

              >



                <div className="text-5xl">

                  {department.icon}

                </div>





                <h2 className="mt-5 text-2xl font-bold text-green-700">

                  {department.name}

                </h2>





                <p className="mt-3 text-gray-600">

                  {department.description}

                </p>





                <Link

                  href={`/departments/${department.id}`}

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

          Find The Right Department

        </h2>


        <p className="mt-3">

          Our specialists are ready to help you.

        </p>


      </section>



    </main>

  );

}