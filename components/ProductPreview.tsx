"use client";

import React from "react";

export default function ProductPreview() {
  return (
    <section
      id="product"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black via-gray-950 to-black relative"
    >
      {/* Background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-b from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Nuestro
            <span className="block bg-gradient-text"> POS Dashboard</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Interfaz moderna y poderosa para gestionar tu negocio en tiempo real
          </p>
        </div>

        {/* Dashboard Preview */}
        <div className="animate-fade-in-up relative">
          {/* Glow background */}
          <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl"></div>

          {/* Main Dashboard */}
          <div className="relative bg-gray-950/80 border border-gray-800 rounded-3xl overflow-hidden backdrop-blur-md">
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-950 px-6 py-4 border-b border-gray-800 flex items-center gap-3">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-gray-500 text-sm ml-4">ArceDev POS — Dashboard Principal</span>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* KPI Cards */}
                {[
                  { label: "Ventas Hoy", value: "$4,850", change: "+12%", icon: "📈", color: "blue" },
                  { label: "Órdenes", value: "64", change: "+8%", icon: "📊", color: "purple" },
                  { label: "Margen", value: "34%", change: "+2%", icon: "💰", color: "green" },
                ].map((card, i) => (
                  <div
                    key={i}
                    className={`p-6 rounded-2xl border border-gray-800 bg-gray-900/30 hover:bg-gray-900/50 transition-all`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-gray-400 text-sm">{card.label}</span>
                      <span className="text-2xl">{card.icon}</span>
                    </div>
                    <p className="text-3xl font-bold mb-2">{card.value}</p>
                    <p className="text-green-400 text-sm">{card.change} este mes</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Sales Chart */}
                <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900/30">
                  <h4 className="font-semibold mb-4 text-gray-300">Ventas esta semana</h4>
                  <div className="h-40 flex items-end gap-2">
                    {[3, 5, 2, 6, 4, 7, 5].map((val, i) => (
                      <div key={i} className="flex-1 flex flex-col gap-1 items-center">
                        <div
                          className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t"
                          style={{ height: `${val * 10}%` }}
                        ></div>
                        <span className="text-xs text-gray-500">{["L", "M", "X", "J", "V", "S", "D"][i]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Transactions */}
                <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900/30">
                  <h4 className="font-semibold mb-4 text-gray-300">Últimas transacciones</h4>
                  <div className="space-y-3">
                    {[
                      { id: "#001", amount: "$125.50", status: "Completada", icon: "✓" },
                      { id: "#002", amount: "$89.99", status: "Completada", icon: "✓" },
                      { id: "#003", amount: "$234.00", status: "Completada", icon: "✓" },
                      { id: "#004", amount: "$56.75", status: "Pendiente", icon: "⏳" },
                    ].map((trans, i) => (
                      <div key={i} className="flex justify-between items-center p-3 bg-gray-800/30 rounded-lg">
                        <div>
                          <p className="text-gray-300 font-medium">{trans.id}</p>
                          <p className="text-gray-500 text-sm">{trans.status}</p>
                        </div>
                        <span className="text-green-400 font-semibold">{trans.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inventory */}
                <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900/30 lg:col-span-2">
                  <h4 className="font-semibold mb-4 text-gray-300">Inventario en tiempo real</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { name: "Bebidas", count: "245", icon: "🥤" },
                      { name: "Snacks", count: "189", icon: "🍿" },
                      { name: "Accesorios", count: "67", icon: "🎧" },
                      { name: "Electrónica", count: "42", icon: "📱" },
                    ].map((item, i) => (
                      <div key={i} className="p-4 bg-gray-800/30 rounded-lg text-center hover:bg-gray-800/50 transition-colors cursor-pointer">
                        <span className="text-3xl block mb-2">{item.icon}</span>
                        <p className="text-gray-400 text-sm">{item.name}</p>
                        <p className="text-xl font-bold text-gray-200 mt-1">{item.count}</p>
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
