
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative bg-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Sonrisas que <span className="text-blue-600">Transforman</span> Vidas
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-lg">
            En DentalPro combinamos tecnología de punta con un trato humano excepcional. Descubre la odontología del futuro, hoy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contacto" className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-xl text-center">
              Agendar Primera Cita
            </a>
            <a href="#servicios" className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl border-2 border-blue-600 hover:bg-blue-50 transition text-center">
              Nuestros Servicios
            </a>
          </div>
          <div className="mt-10 flex items-center space-x-4">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <img key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src={`https://picsum.photos/seed/user${i}/100/100`} alt="Testimonio" />
              ))}
            </div>
            <p className="text-sm text-gray-500 font-medium">+2,500 pacientes felices confían en nosotros</p>
          </div>
        </div>
        <div className="md:w-1/2 mt-12 md:mt-0 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <img 
            src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800" 
            alt="Odontología Moderna" 
            className="rounded-3xl shadow-2xl relative z-10 border-8 border-white"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
