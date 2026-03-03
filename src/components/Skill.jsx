import { useEffect, useState } from "react";

export default function Skill() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const skills = [
    { title: "React", emoji: "⚛️", level: 90 },
    { title: "Tailwind CSS", emoji: "🎨", level: 85 },
    { title: "JavaScript", emoji: "📜", level: 88 },
    { title: "GSAP", emoji: "✨", level: 75 },
    { title: "Git & GitHub", emoji: "🐙", level: 80 },
    { title: "Responsive Design", emoji: "📱", level: 95 },
  ];

  return (
    <section
      id="skills"
      className="bg-[#F1F5F9] text-[#111827] py-24 px-6 overflow-x-hidden"
    >
      <h2 className="text-4xl font-bold mb-16 text-center text-[#111827]">
        Skills
      </h2>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {skills.map((skill, idx) => (
          <div
            key={idx}
            className={`bg-white p-8 rounded-3xl shadow-xl transform transition-all duration-500 
              hover:scale-105 hover:shadow-2xl hover:-translate-y-1 cursor-pointer
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            `}
            style={{ transitionDelay: `${idx * 150}ms` }}
          >
            <div className="flex items-center gap-4 mb-4 text-2xl">
              <span className="text-3xl">{skill.emoji}</span>
              <h3 className="text-xl font-bold bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent">
                {skill.title}
              </h3>
            </div>

            <p className="text-gray-600 mb-4 text-sm">
              Skill Level: {skill.level}%
            </p>

                       <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="h-3 rounded-full transition-all duration-1000 bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA]"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}