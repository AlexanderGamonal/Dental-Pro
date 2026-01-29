
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import CommentSection from './components/CommentSection';
import AppointmentForm from './components/AppointmentForm';
import DentalAssistant from './components/DentalAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        {/* Statistics Banner */}
        <section className="bg-white py-12 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-3xl font-bold text-blue-600">15+</p>
                <p className="text-sm text-gray-500">Años de experiencia</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">5k+</p>
                <p className="text-sm text-gray-500">Pacientes atendidos</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">10+</p>
                <p className="text-sm text-gray-500">Especialistas</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">100%</p>
                <p className="text-sm text-gray-500">Casos de éxito</p>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <CommentSection />
        <AppointmentForm />
      </main>
      
      <Footer />
      
      {/* Floating AI Assistant */}
      <DentalAssistant />
      
      {/* Custom Styles / Global Overrides */}
      <style>{`
        .glass {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
};

export default App;
