import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import TechGrid from "./components/Skills";
import BackgroundParticulas from "./components/BackgroundParticulas";

function App() {
  return (
    <div className="w-[100%] h-[100%]">
      {/* Fondo de partículas detrás de todo */}


      <BackgroundParticulas />
      {/* Contenido encima del fondo */}
      <Navbar />

      <section id="inicio" className=" min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 text-gray-900">
        <Hero />
      </section>

      <section id="sobre-mi" className="min-h-screen flex items-center justify-center py-20 px-4 backdrop-blur-md"> 
        <About />
      </section>
      
      <section id="proyectos"  className="relative min-h-screen px-4 py-20">
        <Projects />
      </section>

      <section id="skills" className="py-20 px-4">
        <TechGrid />
      </section>

      <section id="contacto" className="relative min-h-screen py-20 px-4 backdrop-blur-md">
        <Contact />
      </section>

        <Footer />

    </div>
  );
}

export default App;
