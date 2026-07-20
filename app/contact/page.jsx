export default function ContactPage() {
  return (
    <main>


      {/* Header */}
      <section className="bg-green-50 py-20">

        <div className="mx-auto max-w-7xl px-4 text-center">

          <h1 className="text-4xl font-bold text-green-700 md:text-5xl">
            Contact Us
          </h1>


          <p className="mt-5 text-gray-600">
            Get in touch with Shondani Diagnostic Center.
          </p>

        </div>

      </section>




      {/* Contact Section */}
      <section className="py-16">

        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2">



          {/* Contact Info */}
          <div>


            <h2 className="text-3xl font-bold">
              Get In Touch
            </h2>


            <p className="mt-4 text-gray-600">
              We are always ready to help you with
              diagnostic services and healthcare information.
            </p>



            <div className="mt-8 space-y-5">


              <div className="rounded-xl bg-green-50 p-5">

                <h3 className="font-bold text-green-700">
                  📍 Address
                </h3>

                <p className="mt-2 text-gray-600">
                  Sylhet, Bangladesh
                </p>

              </div>




              <div className="rounded-xl bg-green-50 p-5">

                <h3 className="font-bold text-green-700">
                  📞 Phone
                </h3>

                <p className="mt-2 text-gray-600">
                  +880 1XXX-XXXXXX
                </p>

              </div>




              <div className="rounded-xl bg-green-50 p-5">

                <h3 className="font-bold text-green-700">
                  ✉ Email
                </h3>

                <p className="mt-2 text-gray-600">
                  info@shondani.com
                </p>

              </div>



            </div>


          </div>





          {/* Contact Form */}
          <div className="rounded-2xl border p-8 shadow-sm">


            <h2 className="text-2xl font-bold">
              Send Message
            </h2>



            <input
              type="text"
              placeholder="Your Name"
              className="mt-6 w-full rounded-lg border px-4 py-3 outline-none focus:border-green-600"
            />



            <input
              type="email"
              placeholder="Your Email"
              className="mt-4 w-full rounded-lg border px-4 py-3 outline-none focus:border-green-600"
            />



            <input
              type="text"
              placeholder="Phone Number"
              className="mt-4 w-full rounded-lg border px-4 py-3 outline-none focus:border-green-600"
            />



            <textarea
              placeholder="Your Message"
              className="mt-4 h-32 w-full rounded-lg border px-4 py-3 outline-none focus:border-green-600"
            />



            <button className="mt-5 w-full rounded-lg bg-green-600 py-3 text-white hover:bg-green-700">
              Send Message
            </button>


          </div>


        </div>


      </section>




      {/* Map Placeholder */}
      <section className="bg-gray-100 py-16">


        <div className="mx-auto max-w-7xl px-4">


          <div className="flex h-80 items-center justify-center rounded-xl bg-gray-200">

            <p className="text-gray-500">
              Google Map Area
            </p>

          </div>


        </div>


      </section>


    </main>
  );
}