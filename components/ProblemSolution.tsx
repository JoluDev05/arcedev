"use client";

import React from "react";

const problems = [
  { icon: "❌", text: "Procesos ineficientes y lentos" },
  { icon: "📉", text: "Pérdida de ventas por fallas del sistema" },
  { icon: "📦", text: "Control deficiente del inventario" },
];

const solutions = [
  { icon: "✨", text: "Automatización inteligente" },
  { icon: "📊", text: "Analytics en tiempo real" },
  { icon: "🎯", text: "Control total de tu negocio" },
];

export default function ProblemSolution() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Problems - Left */}
          <div className="animate-fade-in-left">
            <h3 className="text-3xl font-bold mb-8">
              <span className="text-red-400">Problemas</span> comunes
            </h3>

            <div className="space-y-6">
              {problems.map((problem, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 bg-red-500/5 border border-red-500/20 rounded-lg hover:bg-red-500/10 transition-colors"
                >
                  <span className="text-3xl flex-shrink-0">{problem.icon}</span>
                  <p className="text-gray-300 text-lg">{problem.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions - Right */}
          <div className="animate-fade-in-right">
            <h3 className="text-3xl font-bold mb-8">
              <span className="text-green-400">Soluciones</span> de ArceDev
            </h3>

            <div className="space-y-6">
              {solutions.map((solution, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 bg-green-500/5 border border-green-500/20 rounded-lg hover:bg-green-500/10 transition-colors"
                >
                  <span className="text-3xl flex-shrink-0">{solution.icon}</span>
                  <p className="text-gray-300 text-lg">{solution.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
