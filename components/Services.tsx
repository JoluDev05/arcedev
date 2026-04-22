"use client";

import React from "react";

const services = [
  {
    title: "Desarrollo de sistemas POS",
    description: "Sistemas de punto de venta potentes y confiables para gestionar tus ventas en tiempo real.",
    icon: "🛍️",
    color: "from-blue-500/20 to-blue-600/20",
    borderColor: "border-blue-500/30",
  },
  {
    title: "Sitios web profesionales",
    description: "Presencia en línea moderna y optimizada para convertir visitantes en clientes.",
    icon: "🌐",
    color: "from-purple-500/20 to-purple-600/20",
    borderColor: "border-purple-500/30",
  },
  {
    title: "Automatización de procesos",
    description: "Simplifica tus operaciones y aumenta la productividad con soluciones automatizadas.",
    icon: "⚙️",
    color: "from-pink-500/20 to-pink-600/20",
    borderColor: "border-pink-500/30",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black via-gray-950 to-black relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Servicios que transforman
            <span className="block bg-gradient-text"> tu negocio</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Soluciones completas diseñadas para cada aspecto de tu operación
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Glow effect */}
              <div
                className={`absolute -inset-0.5 bg-gradient-to-br ${service.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              ></div>

              {/* Card */}
              <div
                className={`relative bg-gray-950/50 border ${service.borderColor} rounded-2xl p-8 backdrop-blur-md h-full hover:bg-gray-900/50 transition-all duration-300 group-hover:translate-y-2`}
              >
                {/* Icon */}
                <div className="text-5xl mb-4">{service.icon}</div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 text-white">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors font-medium text-sm"
                >
                  Leer más
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
