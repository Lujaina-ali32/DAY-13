import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Home from "./components/Home";
import About from "./components/About";
import Skill from "./components/Skill";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Home />
      <About />
      <Skill />
      <Projects />
      <Contact />
    </>
  );
}

export default App;