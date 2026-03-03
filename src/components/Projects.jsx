export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      img: "https://i.pinimg.com/1200x/7a/3a/d6/7a3ad64e98b01f9786e9a71d464fbb8e.jpg",
      link: "#",
      description: "Full-featured e-commerce platform with cart, payment, and admin panel.",
    },
    {
      title: "Portfolio Website",
      img: "https://i.pinimg.com/736x/4d/87/6e/4d876ed79f881a6f98c0a9ce5fa2cf19.jpg",
      link: "#",
      description: "Responsive personal portfolio built with React and Tailwind CSS.",
    },
    {
      title: "Task Management App",
      img: "https://i.pinimg.com/736x/5e/b2/44/5eb24479c59f062139e4ebd4bc80bce5.jpg",
      link: "#",
      description: "Interactive task manager with drag & drop and animation features.",
    },
    {
      title: "Blog Platform",
      img: "https://i.pinimg.com/736x/d4/89/2a/d4892a132e22a982e0e5821b16ed8962.jpg",
      link: "#",
      description: "Dynamic blog platform with CMS, comments, and responsive design.",
    },
    {
      title: "Social Media Dashboard",
      img: "https://i.pinimg.com/736x/9f/fc/68/9ffc680aa3403fcdd204901a9658d359.jpg",
      link: "#",
      description: "Analytics dashboard with interactive charts and dark mode theme.",
    },
    {
      title: "Weather App",
      img: "https://i.pinimg.com/1200x/06/c4/f7/06c4f70ec5931e2342e703e8a3f0a253.jpg",
      link: "#",
      description: "Weather forecast application with real-time API data and animations.",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-[#F1F5F9] py-24 px-6 overflow-x-hidden"
    >
      <h2 className="text-4xl font-bold mb-16 text-center text-[#111827]">
        Projects
      </h2>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="relative group overflow-hidden rounded-3xl shadow-xl cursor-pointer transform transition duration-500 hover:scale-105 hover:shadow-2xl"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-80 object-cover rounded-3xl group-hover:scale-110 transition-transform duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold mb-2">
                {project.title}
              </h3>
              <p className="text-gray-300 text-sm">{project.description}</p>
              <a
                href={project.link}
                className="mt-4 inline-block px-6 py-2 border border-white text-white rounded-full text-sm font-medium transition-all duration-300 hover:bg-white hover:text-[#2563EB]"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}