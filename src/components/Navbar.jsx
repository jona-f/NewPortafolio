import React, { useState, useEffect } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  useEffect(() => {
  if (menuOpen) {
    document.body.classList.add("overflow-hidden");
  } else {
    document.body.classList.remove("overflow-hidden");
  }
}, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // Cambia fondo si scroll > 50px
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors ${
      scrolled ? 'bg-black/60 backdrop-blur-md text-white shadow-md' : 'bg-transparent text-indigo-600'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold tracking-wide cursor-pointer select-none">
          J. Fajardo
        </h1>

        {/* Menú escritorio */}
        <ul className="hidden md:flex gap-10 font-semibold text-lg">
          <li>
            <a href="#inicio" className="hover:text-indigo-400 transition-colors duration-200">
              Inicio
            </a>
          </li>
          <li>
            <a href="#sobre-mi" className="hover:text-indigo-400 transition-colors duration-200">
              Sobre mí
            </a>
          </li>
          <li>
            <a href="#proyectos" className="hover:text-indigo-400 transition-colors duration-200">
              Proyectos
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-indigo-400 transition-colors duration-200">
              Skills
              </a>
          </li>
          <li>
            <a href="#contacto" className="hover:text-indigo-400 transition-colors duration-200">
              Contacto
            </a>
          </li>
        </ul>

        {/* Botón hamburguesa */}
        <button
          aria-label="Toggle menu"
          className="md:hidden text-black text-3xl focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded"
          onClick={toggleMenu}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className={`md:hidden h-screen bg-black/90 text-white px-6 py-6 text-right shadow-lg backdrop-blur-md`}>
          <ul className="flex flex-col gap-6 text-lg font-semibold">
            <li>
              <a
                href="#inicio"
                onClick={toggleMenu}
                className="hover:text-indigo-400 transition-colors duration-200"
              >
                Inicio
              </a>
            </li>
            <li>
              <a
                href="#sobre-mi"
                onClick={toggleMenu}
                className="hover:text-indigo-400 transition-colors duration-200"
              >
                Sobre mí
              </a>
            </li>
            <li>
              <a
                href="#proyectos"
                onClick={toggleMenu}
                className="hover:text-indigo-400 transition-colors duration-200"
              >
                Proyectos
              </a>
            </li>
            <li>
              <a
                href="#contacto"
                onClick={toggleMenu}
                className="hover:text-indigo-400 transition-colors duration-200"
              >
                Contacto
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

