// src/app/orders/page.tsx
import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gestión de Pedidos',
};

const OrdersPage = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="w-full md:max-w-md">
          <label className="flex flex-col min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30">
              <div className="text-text-light-secondary dark:text-dark-secondary flex items-center justify-center pl-4">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-text-light-primary dark:text-dark-primary focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-text-light-secondary placeholder:dark:text-dark-secondary px-2 text-base font-normal leading-normal" placeholder="Buscar por código, cliente..." value=""/>
            </div>
          </label>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-surface-light dark:bg-surface-dark text-text-light-primary dark:text-dark-primary text-sm font-medium leading-normal border border-border-light dark:border-border-dark hover:bg-primary/10 transition-colors gap-2">
            <span className="material-symbols-outlined text-lg">download</span>
            <span className="truncate">Exportar a CSV</span>
          </button>
        </div>
      </div>
      <div className="flex gap-2 flex-wrap">
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 text-text-light-primary dark:text-dark-primary px-4">
          <p className="text-sm font-medium leading-normal">Todos</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-light dark:bg-surface-dark hover:bg-primary/20 border border-border-light dark:border-border-dark px-4 transition-colors">
          <p className="text-sm font-medium leading-normal">Pendiente</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-light dark:bg-surface-dark hover:bg-primary/20 border border-border-light dark:border-border-dark px-4 transition-colors">
          <p className="text-sm font-medium leading-normal">En Proceso</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-light dark:bg-surface-dark hover:bg-primary/20 border border-border-light dark:border-border-dark px-4 transition-colors">
          <p className="text-sm font-medium leading-normal">Completado</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-light dark:bg-surface-dark hover:bg-primary/20 border border-border-light dark:border-border-dark pl-4 pr-3 transition-colors">
          <p className="text-sm font-medium leading-normal">Fecha</p>
          <span className="material-symbols-outlined text-lg">arrow_drop_down</span>
        </button>
      </div>
      <div className="overflow-hidden rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="bg-background-light dark:bg-background-dark">
                <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider text-text-light-secondary dark:text-dark-secondary">ID Pedido</th>
                <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider text-text-light-secondary dark:text-dark-secondary">Cliente</th>
                <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider text-text-light-secondary dark:text-dark-secondary">Fecha de Creación</th>
                <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider text-text-light-secondary dark:text-dark-secondary">Estado</th>
                <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider text-text-light-secondary dark:text-dark-secondary">Monto Total</th>
                <th className="px-4 py-3 text-left text-sm font-semibold uppercase tracking-wider text-text-light-secondary dark:text-dark-secondary">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light dark:divide-border-dark">
              {/* Mock Data */}
              <tr className="hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors">
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-text-light-secondary dark:text-dark-secondary">#12548</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">Ana García</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-dark-secondary">2023-10-26</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm">
                  <div className="inline-flex items-center gap-2 rounded-full bg-status-completed/10 px-3 py-1 text-sm font-medium text-status-completed">
                    <span className="h-2 w-2 rounded-full bg-status-completed"></span>
                    Completado
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-dark-secondary">$150.00</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-primary cursor-pointer">Ver Detalles</td>
              </tr>
              <tr className="hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors">
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-text-light-secondary dark:text-dark-secondary">#12547</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">Carlos Rodriguez</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-dark-secondary">2023-10-26</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm">
                  <div className="inline-flex items-center gap-2 rounded-full bg-status-processing/10 px-3 py-1 text-sm font-medium text-status-processing">
                    <span className="h-2 w-2 rounded-full bg-status-processing"></span>
                    En Proceso
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-dark-secondary">$200.50</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-primary cursor-pointer">Ver Detalles</td>
              </tr>
              <tr className="hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors">
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-text-light-secondary dark:text-dark-secondary">#12546</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">Luisa Fernandez</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-dark-secondary">2023-10-25</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm">
                  <div className="inline-flex items-center gap-2 rounded-full bg-status-pending/10 px-3 py-1 text-sm font-medium text-status-pending">
                    <span className="h-2 w-2 rounded-full bg-status-pending"></span>
                    Pendiente
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-text-light-secondary dark:text-dark-secondary">$75.20</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-primary cursor-pointer">Ver Detalles</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 border-t border-border-light dark:border-border-dark">
          <div className="text-sm text-text-light-secondary dark:text-dark-secondary">
            Mostrando <span className="font-medium">1-3</span> de <span className="font-medium">100</span> resultados
          </div>
          <div className="flex items-center justify-center">
            <a className="flex size-10 items-center justify-center rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors" href="#">
              <span className="material-symbols-outlined">chevron_left</span>
            </a>
            <a className="text-sm font-bold leading-normal tracking-[0.015em] flex size-10 items-center justify-center text-text-light-primary dark:text-text-dark-primary rounded-lg bg-primary/20" href="#">1</a>
            <a className="text-sm font-normal leading-normal flex size-10 items-center justify-center rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors" href="#">2</a>
            <a className="text-sm font-normal leading-normal flex size-10 items-center justify-center rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors" href="#">3</a>
            <span className="text-sm font-normal leading-normal flex size-10 items-center justify-center">...</span>
            <a className="text-sm font-normal leading-normal flex size-10 items-center justify-center rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors" href="#">10</a>
            <a className="flex size-10 items-center justify-center rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors" href="#">
              <span className="material-symbols-outlined">chevron_right</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;
