
import React from 'react';
import { Service } from '../types';

const services: Service[] = [
  { id: '1', title: 'Diseño de Sonrisa', description: 'Transformamos tu estética dental con carillas y blanqueamiento láser.', icon: '✨', priceRange: 'Desde $200' },
  { id: '2', title: 'Ortodoncia Invisible', description: 'Alinea tus dientes sin que nadie lo note con alineadores transparentes.', icon: '🦷', priceRange: 'Cuotas desde $50' },
  { id: '3', title: 'Implantes Dentales', description: 'Recupera la funcionalidad y estética con piezas de alta durabilidad.', icon: '🛠️', priceRange: 'Consultar' },
  { id: '4', title: 'Odontopediatría', description: 'Cuidado especializado para los más pequeños en un ambiente divertido.', icon: '👶', priceRange: 'Desde $40' },
  { id: '5', title: 'Endodoncia Láser', description: 'Tratamientos de conducto indoloros con tecnología de avanzada.', icon: '🔬', priceRange: 'Desde $120' },
  { id: '6', title: 'Higiene Profunda', description: 'Limpieza con ultrasonido y pulido para una salud gingival óptima.', icon: '🧼', priceRange: 'Desde $30' },
];

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Servicios Especializados</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Ofrecemos soluciones integrales para cada miembro de la familia, utilizando la mejor tecnología disponible en el mercado.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => (
            <div key={service.id} className="group p-8 bg-gray-50 rounded-2xl hover:bg-blue-600 hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
              <div className="text-4xl mb-4 group-hover:scale-110 transition duration-300">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-white">{service.title}</h3>
              <p className="text-gray-600 mb-6 group-hover:text-blue-50 leading-relaxed">{service.description}</p>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-sm font-semibold text-blue-600 group-hover:text-white uppercase tracking-wider">{service.priceRange}</span>
                <button className="text-blue-600 group-hover:text-white font-bold flex items-center hover:underline">
                  Saber más
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
