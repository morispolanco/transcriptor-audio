
import React from 'react';

export default function SettingsView(): React.ReactNode {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-white">Ajustes</h1>
      <div className="bg-slate-800 p-8 rounded-lg text-center">
        <i className="fa-solid fa-gears text-4xl text-slate-500 mb-4"></i>
        <h2 className="text-xl font-semibold text-slate-300">Página de Ajustes en Construcción</h2>
        <p className="text-slate-400 mt-2">
          Aquí podrás configurar tus preferencias de la aplicación, como el tema, el idioma y las opciones de exportación.
        </p>
      </div>
    </div>
  );
}
