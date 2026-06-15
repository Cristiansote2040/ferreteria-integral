"use client";

import { useState } from "react";

export default function CuentaPage() {
  const [activeTab, setActiveTab] = useState("perfil");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">Mi Cuenta</h1>
          <p className="mt-2 text-white/80">Gestiona tus datos y pedidos</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab("perfil")}
              className={`flex-1 py-4 px-6 font-medium text-center ${activeTab === "perfil" ? "text-primary border-b-2 border-primary" : "text-gray-500 hover:text-gray-700"}`}
            >
              Mi Perfil
            </button>
            <button
              onClick={() => setActiveTab("pedidos")}
              className={`flex-1 py-4 px-6 font-medium text-center ${activeTab === "pedidos" ? "text-primary border-b-2 border-primary" : "text-gray-500 hover:text-gray-700"}`}
            >
              Mis Pedidos
            </button>
            <button
              onClick={() => setActiveTab("direcciones")}
              className={`flex-1 py-4 px-6 font-medium text-center ${activeTab === "direcciones" ? "text-primary border-b-2 border-primary" : "text-gray-500 hover:text-gray-700"}`}
            >
              Direcciones
            </button>
          </div>
          
          <div className="p-8">
            {activeTab === "perfil" && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                    <input type="text" defaultValue="Juan Pérez" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" defaultValue="juan@email.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                  <input type="tel" defaultValue="011 1234-5678" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition">Guardar Cambios</button>
              </div>
            )}

            {activeTab === "pedidos" && (
              <div className="text-center py-8 text-gray-500">
                <p>No tenés pedidos aún</p>
                <a href="/productos" className="text-primary hover:underline mt-2 block">Ver productos</a>
              </div>
            )}

            {activeTab === "direcciones" && (
              <div className="text-center py-8 text-gray-500">
                <p>No tenés direcciones guardadas</p>
                <button className="text-primary hover:underline mt-2">Agregar dirección</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}