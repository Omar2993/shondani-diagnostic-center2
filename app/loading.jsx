export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-green-50">

      <div className="text-center">

        <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-green-600 border-t-transparent"></div>


        <h2 className="mt-5 text-2xl font-bold text-green-700">
          Loading...
        </h2>


        <p className="mt-2 text-gray-600">
          Please wait
        </p>

      </div>

    </div>
  );
}