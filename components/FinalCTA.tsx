"use client";

import React from "react";

export default function FinalCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-500/5 via-transparent to-purple-500/5"></div>
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-b from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-glow"></div>

      <div className="max-w-4xl mx-auto relative z-10 text-center animate-fade-in-up">
        <h2 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
          Lleva tu negocio al
          <span className="block bg-gradient-text"> siguiente nivel</span>
        </h2>

        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Únete a cientos de empresas que ya están transformando su operación con ArceDev. Comienza tu prueba gratuita hoy.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg glow-blue">
            Iniciar prueba gratuita
          </button>
          <button className="px-8 py-4 border-2 border-purple-500 text-purple-400 rounded-xl font-semibold hover:bg-purple-500/10 hover:text-purple-300 transition-all">
            Agendar demostración
          </button>
        </div>

        {/* Trust badges */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row gap-8 justify-center items-center text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <span>✓</span>
            <span>Prueba gratuita de 14 días</span>
          </div>
          <div className="flex items-center gap-2">
            <span>✓</span>
            <span>No se requiere tarjeta de crédito</span>
          </div>
          <div className="flex items-center gap-2">
            <span>✓</span>
            <span>Soporte en español 24/7</span>
          </div>
        </div>
      </div>
    </section>
  );
}
