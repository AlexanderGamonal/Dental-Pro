
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold text-white mb-6 block">DentalPro</span>
            <p className="max-w-sm">
              Dedicados a brindar servicios odontológicos de calidad con la más alta tecnología y un equipo de profesionales comprometidos con tu bienestar.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400">Inicio</a></li>
              <li><a href="#servicios" className="hover:text-blue-400">Servicios</a></li>
              <li><a href="#comentarios" className="hover:text-blue-400">Pacientes</a></li>
              <li><a href="#contacto" className="hover:text-blue-400">Citas</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm">Horario</h4>
            <ul className="space-y-2">
              <li>Lunes - Viernes: 8:00 - 20:00</li>
              <li>Sábados: 9:00 - 15:00</li>
              <li>Domingos: Cerrado</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2024 DentalPro Clínica Odontológica. Todos los derechos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Política de Privacidad</a>
            <a href="#" className="hover:text-white">Términos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
