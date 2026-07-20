import Link from "next/link";
import Image from "next/image";

const doctors = [
  {
    id: "rahman",
    name: "Dr. Rahman",
    speciality: "Cardiologist",
    time: "10:00 AM - 2:00 PM",
    image: "/images/doctor1.jpg",
  },
  {
    id: "ahmed",
    name: "Dr. Ahmed",
    speciality: "Medicine Specialist",
    time: "3:00 PM - 7:00 PM",
    image: "/images/doctor2.jpg",
  },
  {
    id: "karim",
    name: "Dr. Karim",
    speciality: "Neurologist",
    time: "5:00 PM - 9:00 PM",
    image: "/images/doctor3.jpg",
  },
];

export default function DoctorsPage() {
  return (
    <main>
      <section className="bg-green-50 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-5xl font-bold text-green-700">
            Our Doctors
          </h1>

          <p className="mt-4 text-gray-600">
            Meet our experienced medical professionals.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="overflow-hidden rounded-2xl bg-white shadow-lg"
            >
              <Image
                src={doctor.image}
                alt={doctor.name}
                width={500}
                height={350}
                className="h-72 w-full object-cover"
              />

              <div className="p-6 text-center">
                <h2 className="text-2xl font-bold">
                  {doctor.name}
                </h2>

                <p className="mt-2 text-green-600">
                  {doctor.speciality}
                </p>

                <p className="mt-4 text-gray-500">
                  Chamber Time
                </p>

                <p>{doctor.time}</p>

                <Link
                  href={`/doctors/${doctor.id}`}
                  className="mt-6 inline-block rounded-lg bg-green-600 px-6 py-2 text-white hover:bg-green-700"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}