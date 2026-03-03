export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0F172A] text-white py-24 px-6"
    >
      <h2 className="text-4xl font-bold mb-12 text-center text-white">
        Contact Me
      </h2>

      <div className="max-w-3xl mx-auto bg-[#111827] rounded-3xl p-10 shadow-xl">
        <form className="flex flex-col gap-6">
         
          <input
            type="text"
            placeholder="Your Name"
            className="px-6 py-3 rounded-xl border border-gray-600 bg-[#1E293B] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all duration-300"
          />

        
          <input
            type="email"
            placeholder="Your Email"
            className="px-6 py-3 rounded-xl border border-gray-600 bg-[#1E293B] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all duration-300"
          />

                  <textarea
            placeholder="Your Message"
            rows={6}
            className="px-6 py-3 rounded-xl border border-gray-600 bg-[#1E293B] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all duration-300"
          ></textarea>

         
          <button
            type="submit"
            className="w-max px-8 py-3 bg-[#2563EB] hover:bg-[#3B82F6] rounded-full font-medium transition-all duration-300 mx-auto"
          >
            Send Message
          </button>
        </form>

        <div className="mt-10 text-center text-gray-400 space-y-2">
          <p>Email: <span className="text-[#2563EB]">hello@yourdomain.com</span></p>
          <p>Phone: <span className="text-[#2563EB]">+92 300 0000000</span></p>
          <p>Location: <span className="text-[#2563EB]">Karachi, Pakistan</span></p>
        </div>
      </div>
    </section>
  );
}