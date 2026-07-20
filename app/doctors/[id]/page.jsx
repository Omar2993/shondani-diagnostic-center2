import Link from "next/link";


const doctors = {

  rahman: {
    name: "Dr. Rahman",
    speciality: "Cardiologist",
    time: "10:00 AM - 2:00 PM",
    image: "/images/doctor1.jpg",
    about:
      "Dr. Rahman is an experienced cardiologist providing expert heart care and consultation.",
  },


  ahmed: {
    name: "Dr. Ahmed",
    speciality: "Medicine Specialist",
    time: "3:00 PM - 7:00 PM",
    image: "/images/doctor2.jpg",
    about:
      "Dr. Ahmed provides general medicine consultation and patient care.",
  },


  karim: {
    name: "Dr. Karim",
    speciality: "Neurologist",
    time: "5:00 PM - 9:00 PM",
    image: "/images/doctor3.jpg",
    about:
      "Dr. Karim specializes in neurological disorders and advanced treatment.",
  },

};




export default function DoctorDetails({params}) {


  const doctor = doctors[params.id];



  if(!doctor){

    return (

      <div className="flex min-h-screen items-center justify-center">

        <h1 className="text-3xl font-bold">
          Doctor Not Found
        </h1>

      </div>

    );

  }




  return (

    <main>


      <section className="bg-green-50 py-16">


        <div className="mx-auto max-w-5xl px-4">


          <div className="grid gap-10 rounded-2xl bg-white p-8 shadow md:grid-cols-2">


            <img

              src={doctor.image}

              alt={doctor.name}

              className="h-96 w-full rounded-xl object-cover"

            />



            <div>


              <h1 className="text-4xl font-bold text-green-700">

                {doctor.name}

              </h1>



              <p className="mt-4 text-xl">

                {doctor.speciality}

              </p>



              <p className="mt-4 text-gray-600">

                Chamber Time: {doctor.time}

              </p>




              <p className="mt-6 text-gray-600">

                {doctor.about}

              </p>





              <button className="mt-8 rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700">

                Book Appointment

              </button>



            </div>


          </div>


        </div>


      </section>





      <div className="py-10 text-center">


        <Link

          href="/doctors"

          className="rounded-lg border border-green-600 px-6 py-3 text-green-700"

        >

          Back To Doctors

        </Link>


      </div>



    </main>

  );

}