"use client";

import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background gradient glow */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-glow"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-purple-500/20 to-blue-500/20 rounded-full blur-3xl animate-glow" style={{ animationDelay: "1s" }}></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="animate-fade-in-left">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Software que impulsa tu
              <span className="block bg-gradient-text"> negocio</span>
            </h1>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-lg">
              Sistemas POS y soluciones digitales diseñadas para hacer crecer tu empresa de forma simple y eficiente.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg glow-blue">
                Ver demo
              </button>
              <button className="px-8 py-4 border-2 border-purple-500 text-purple-400 rounded-xl font-semibold hover:bg-purple-500/10 hover:text-purple-300 transition-all">
                Contactar
              </button>
            </div>
          </div>

          {/* Right: Dashboard Mockup */}
          <div className="relative animate-fade-in-right">
            <div className="relative">
              {/* Glow background */}
              <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-2xl blur-xl"></div>

              {/* Dashboard Card */}
              <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-950/50 border border-gray-800 rounded-2xl p-1 backdrop-blur-md overflow-hidden">
                {/* Header */}
                <div className="bg-gray-950 px-6 py-4 border-b border-gray-800">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-800">
                      <p className="text-gray-500 text-xs">Ventas</p>
                      <p className="text-xl font-bold mt-1">$12,450</p>
                    </div>
                    <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-800">
                      <p className="text-gray-500 text-xs">Pedidos</p>
                      <p className="text-xl font-bold mt-1">248</p>
                    </div>
                    <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-800">
                      <p className="text-gray-500 text-xs">Margen</p>
                      <p className="text-xl font-bold text-green-400 mt-1">32%</p>
                    </div>
                  </div>

                  {/* Chart placeholder */}
                  <div className="h-24 bg-gray-900/30 rounded-lg border border-gray-800 flex items-end gap-1 px-4 py-3">
                    {[4, 2, 5, 3, 6, 2, 4, 5, 3].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-blue-500/50 to-blue-400/30 rounded-t"
                        style={{ height: `${height * 8}%` }}
                      ></div>
                    ))}
                  </div>

                  {/* Recent transactions */}
                  <div className="space-y-2">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="flex justify-between items-center text-xs p-2 bg-gray-900/30 rounded border border-gray-800"
                      >
                        <span className="text-gray-400">Transacción #{item}</span>
                        <span className="text-green-400">+$1,250</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
