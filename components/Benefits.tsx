"use client";

import React from "react";

const benefits = [
  {
    title: "Fácil de usar",
    description: "Interfaz intuitiva que cualquiera puede usar sin capacitación técnica compleja.",
    icon: "👆",
  },
  {
    title: "Acceso en la nube",
    description: "Accede a tu negocio desde cualquier lugar, en cualquier dispositivo, en cualquier momento.",
    icon: "☁️",
  },
  {
    title: "Escalable",
    description: "Crece con tu negocio. Desde una tienda hasta múltiples sucursales.",
    icon: "📈",
  },
  {
    title: "Seguro",
    description: "Encriptación de nivel empresarial para proteger tus datos y los de tus clientes.",
    icon: "🔒",
  },
  {
    title: "Soporte 24/7",
    description: "Equipo de soporte dedicado siempre listo para ayudarte.",
    icon: "📞",
  },
  {
    title: "Integraciones",
    description: "Conecta con tus herramientas favoritas y proveedores existentes.",
    icon: "🔗",
  },
];

export default function Benefits() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Beneficios de usar
            <span className="block bg-gradient-text"> ArceDev</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Todo lo que necesitas para llevar tu negocio al siguiente nivel
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="animate-fade-in-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-8 rounded-2xl border border-gray-800 bg-gray-950/50 hover:bg-gray-900/50 transition-all duration-300 h-full hover:translate-y-2 cursor-pointer">
                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 text-white">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed">
                  {benefit.description}
                </p>

                {/* Icon accent */}
                <div className="mt-6 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full group-hover:w-20 transition-all duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
