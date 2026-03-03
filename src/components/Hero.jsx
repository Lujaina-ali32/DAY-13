export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#0F172A] flex items-center"
    >
      <div className="max-w-7xl mx-auto px-8 w-full grid md:grid-cols-2 gap-20 items-center">
        
               <div className="space-y-10 text-white">

          <div className="uppercase tracking-[4px] text-sm text-gray-400">
            Frontend Developer
          </div>

          <h1 className="text-5xl lg:text-6xl font-semibold leading-[1.1] text-white">
            Crafting Clean & <br /> Scalable Digital Experiences
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed max-w-lg">
            I build high-performance web applications with a strong focus on
            UX, clarity, and modern UI technologies.
          </p>

          <div className="flex gap-6 pt-4">
            <a
              href="#projects"
              className="px-8 py-3 bg-[#2563EB] text-white rounded-full 
              transition-all duration-300 hover:bg-[#1D4ED8] hover:scale-105 active:scale-95"
            >
              View Work
            </a>

            <a
              href="#contact"
              className="px-8 py-3 border border-[#2563EB] text-[#2563EB] rounded-full 
              transition-all duration-300 hover:bg-[#2563EB] hover:text-white hover:scale-105 active:scale-95"
            >
              Contact
            </a>
          </div>
        </div>
  <div className="flex justify-center md:justify-end">
          <div className="relative group">
            <img
              src="https://i.pinimg.com/736x/3b/9c/3f/3b9c3f2d285ae3842bc52d2b0ba39a45.jpg"
              alt="workspace"
              className="w-87.5 sm:w-105 lg:w-125 rounded-2xl 
              shadow-2xl transition-all duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-2xl border border-gray-700 
            transition-all duration-500 group-hover:border-[#2563EB]"></div>
          </div>
        </div>

      </div>
    </section>
  );
}