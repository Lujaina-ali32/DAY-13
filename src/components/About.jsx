import { useEffect, useState } from "react";

export default function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="about"
      className="bg-[#F1F5F9] text-[#111827] py-24 px-6 overflow-x-hidden"
    >
      <div
        className={`max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
       
        <div className="flex-shrink-0 w-full md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
            alt="profile"
            className="rounded-3xl shadow-xl w-full max-w-md mx-auto md:mx-0 transform transition-transform duration-500 hover:scale-105 hover:shadow-2xl"
          />
        </div>

        {/* Text Content */}
        <div className="flex-1 space-y-6 text-center md:text-left">
          <h2 className="text-4xl font-bold text-[#111827]">About Me</h2>

          <p className="text-gray-700 text-lg leading-relaxed">
            I am a dedicated frontend developer specializing in building elegant,
            scalable, and high-performance web applications. I focus on creating
            smooth and intuitive user experiences with modern technologies like React
            and Tailwind CSS.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            I enjoy solving complex problems, writing clean and maintainable code,
            and designing interfaces that are both visually appealing and highly functional.
          </p>
        </div>
      </div>
    </section>
  );
}