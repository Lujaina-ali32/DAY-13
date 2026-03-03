import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full flex justify-center px-4 sm:px-6">
      <nav
        className={`flex items-center justify-between w-full max-w-6xl rounded-full transition-all duration-500 ease-out
        ${scrolled ? "bg-white/90 backdrop-blur-xl shadow-xl px-6 py-3 scale-[0.97]" : "bg-white/60 backdrop-blur-md px-8 py-4"}`}
      >
        {/* Logo */}
        <div className="text-lg font-semibold tracking-[3px] text-[#111] cursor-pointer transition-all duration-300 hover:tracking-[6px]">
          ALEX CARTER
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-14 text-sm font-medium text-[#111]">
          <NavItem text="Home" link="#home" />
          <NavItem text="About" link="#about" />
          <NavItem text="Skills" link="#skills" />
          <NavItem text="Projects" link="#projects" />
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-block text-sm font-medium px-6 py-2.5 rounded-full 
          bg-[#2563EB] text-white 
          transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
        >
          Contact
        </a>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none"
          >
            <span
              className={`block w-8 h-0.5 bg-[#111] transition-transform duration-300 ${open ? "rotate-45 translate-y-2" : ""}`}
            ></span>
            <span
              className={`block w-8 h-0.5 bg-[#111] transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}
            ></span>
            <span
              className={`block w-8 h-0.5 bg-[#111] transition-transform duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`}
            ></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-lg transition-all duration-300 overflow-hidden
        ${open ? "max-h-96" : "max-h-0"}`}
      >
        <div className="flex flex-col items-center py-4 space-y-4 text-[#111]">
          <NavItem text="Home" link="#home" onClick={() => setOpen(false)} />
          <NavItem text="About" link="#about" onClick={() => setOpen(false)} />
          <NavItem text="Skills" link="#skills" onClick={() => setOpen(false)} />
          <NavItem text="Projects" link="#projects" onClick={() => setOpen(false)} />
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full bg-[#2563EB] text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
            onClick={() => setOpen(false)}
          >
            Contact
          </a>
        </div>
      </div>
    </div>
  );
}

/* Reusable Nav Item Component */
function NavItem({ text, link, onClick }) {
  return (
    <a
      href={link}
      onClick={onClick}
      className="relative group transition duration-300"
    >
      {text}
      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#2563EB] transition-all duration-300 group-hover:w-full"></span>
    </a>
  );
}