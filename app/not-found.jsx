import Link from "next/link";


export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-green-50">

      <div className="text-center">


        <h1 className="text-7xl font-bold text-green-700">
          404
        </h1>


        <h2 className="mt-5 text-3xl font-bold">
          Page Not Found
        </h2>


        <p className="mt-3 text-gray-600">
          Sorry, the page you are looking for does not exist.
        </p>



        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
        >
          Go Home
        </Link>


      </div>


    </div>
  );
}