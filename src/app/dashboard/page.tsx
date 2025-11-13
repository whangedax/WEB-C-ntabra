// src/app/page.tsx
import React from 'react';

const OperatorDashboard = () => {
  return (
    <>
      {/* PageHeading */}
      <div className="flex flex-wrap justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-3xl font-bold leading-tight tracking-tight">Panel de Operador</p>
          <p className="text-base font-normal text-text-light/60 dark:text-text-dark/60">Resumen conciso de las tareas pendientes y pedidos recientes.</p>
        </div>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
          <p className="text-base font-medium">Pedidos Pendientes</p>
          <p className="text-4xl font-bold tracking-tight text-warning">12</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
          <p className="text-base font-medium">Pedidos en Proceso</p>
          <p className="text-4xl font-bold tracking-tight text-primary">8</p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
          <p className="text-base font-medium">Pedidos Completados</p>
          <p className="text-4xl font-bold tracking-tight text-success">34</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tareas Pendientes and Pedidos Recientes */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Tareas Pendientes */}
          <div className="flex flex-col">
            <h2 className="text-xl font-bold leading-tight tracking-tight pb-4">Tareas Pendientes</h2>
            <div className="space-y-3 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark p-4">
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="bg-warning/20 text-warning p-2 rounded-full"><span className="material-symbols-outlined">priority_high</span></div>
                  <p className="font-medium">Confirmar 3 nuevos pedidos</p>
                </div>
                <span className="material-symbols-outlined text-text-light/50 dark:text-text-dark/50">chevron_right</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="bg-danger/20 text-danger p-2 rounded-full"><span className="material-symbols-outlined">error</span></div>
                  <p className="font-medium">Resolver 1 incidencia en pedido #84321</p>
                </div>
                <span className="material-symbols-outlined text-text-light/50 dark:text-text-dark/50">chevron_right</span>
              </div>
            </div>
          </div>
          {/* Pedidos Recientes */}
          <div className="flex flex-col">
            <h2 className="text-xl font-bold leading-tight tracking-tight pb-4">Pedidos Recientes</h2>
            <div className="overflow-x-auto rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-border-light dark:border-border-dark text-text-light/60 dark:text-text-dark/60">
                  <tr>
                    <th className="px-6 py-4 font-medium" scope="col">ID Pedido</th>
                    <th className="px-6 py-4 font-medium" scope="col">Cliente</th>
                    <th className="px-6 py-4 font-medium" scope="col">Estado</th>
                    <th className="px-6 py-4 font-medium" scope="col">Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border-light dark:border-border-dark">
                    <td className="whitespace-nowrap px-6 py-4 font-medium">#98765</td>
                    <td className="whitespace-nowrap px-6 py-4">Ana Torres</td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-success/20 px-2.5 py-0.5 text-xs font-semibold text-success">Completado</span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">2023-10-27</td>
                  </tr>
                  <tr className="border-b border-border-light dark:border-border-dark">
                    <td className="whitespace-nowrap px-6 py-4 font-medium">#98764</td>
                    <td className="whitespace-nowrap px-6 py-4">Carlos Gómez</td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-semibold text-primary">En Proceso</span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">2023-10-27</td>
                  </tr>
                  <tr className="border-b border-border-light dark:border-border-dark">
                    <td className="whitespace-nowrap px-6 py-4 font-medium">#98763</td>
                    <td className="whitespace-nowrap px-6 py-4">Luisa Fernández</td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-warning/20 px-2.5 py-0.5 text-xs font-semibold text-warning">Pendiente</span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">2023-10-26</td>
                  </tr>
                  <tr>
                    <td className="whitespace-nowrap px-6 py-4 font-medium">#98762</td>
                    <td className="whitespace-nowrap px-6 py-4">Javier Ríos</td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-danger/20 px-2.5 py-0.5 text-xs font-semibold text-danger">Cancelado</span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">2023-10-26</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* Accesos Rapidos */}
        <div className="lg:col-span-1 flex flex-col">
          <h2 className="text-xl font-bold leading-tight tracking-tight pb-4">Accesos Rápidos</h2>
          <div className="space-y-4 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark p-6">
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-primary/90">
              <span className="material-symbols-outlined">add_circle</span>
              <span>Crear Nuevo Pedido</span>
            </button>
            <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-border-light dark:border-border-dark px-4 py-3 text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5">
              <span className="material-symbols-outlined">search</span>
              <span>Buscar Pedido</span>
            </button>
            <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-border-light dark:border-border-dark px-4 py-3 text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5">
              <span className="material-symbols-outlined">assessment</span>
              <span>Generar Reporte</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OperatorDashboard;
