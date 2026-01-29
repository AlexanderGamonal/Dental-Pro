
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-blue-600 flex items-center">
              <svg className="w-8 h-8 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l-9 5 9 5 9-5-9-5z"></path>
              </svg>
              DentalPro
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-gray-600 hover:text-blue-600 font-medium">Inicio</a>
            <a href="#servicios" className="text-gray-600 hover:text-blue-600 font-medium">Servicios</a>
            <a href="#comentarios" className="text-gray-600 hover:text-blue-600 font-medium">Comunidad</a>
            <a href="#contacto" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition duration-300 shadow-lg">Cita Ahora</a>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-2">
          <a href="#inicio" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-gray-600 hover:bg-blue-50">Inicio</a>
          <a href="#servicios" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-gray-600 hover:bg-blue-50">Servicios</a>
          <a href="#comentarios" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-gray-600 hover:bg-blue-50">Comunidad</a>
          <a href="#contacto" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-blue-600 font-bold">Cita Ahora</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
