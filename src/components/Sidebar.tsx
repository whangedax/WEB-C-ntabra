// src/components/Sidebar.tsx
import React from 'react';

const Sidebar = () => {
  return (
    <aside className="flex h-full w-64 flex-col justify-between border-r border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-4 shrink-0">
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-3 px-2">
          <div className="text-primary size-8">
            {/* Placeholder for Logo SVG */}
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_6_319)">
                <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z"></path>
              </g>
              <defs>
                <clipPath id="clip0_6_319">
                  <rect fill="white" height="48" width="48"></rect>
                </clipPath>
              </defs>
            </svg>
          </div>
          <h2 className="text-xl font-bold tracking-[-0.015em]">Gestión App</h2>
        </div>
        <nav className="flex flex-col gap-2">
          <a className="flex items-center gap-3 rounded-lg bg-primary/20 px-3 py-2 text-primary" href="#">
            <span className="material-symbols-outlined">grid_view</span>
            <p className="text-sm font-semibold">Dashboard</p>
          </a>
          <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-light/80 dark:text-text-dark/80 hover:bg-black/5 dark:hover:bg-white/5" href="#">
            <span className="material-symbols-outlined">package_2</span>
            <p className="text-sm font-medium">Pedidos</p>
          </a>
          <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-light/80 dark:text-text-dark/80 hover:bg-black/5 dark:hover:bg-white/5" href="#">
            <span className="material-symbols-outlined">inventory_2</span>
            <p className="text-sm font-medium">Inventario</p>
          </a>
        </nav>
      </div>
      <div className="flex flex-col gap-4">
        <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-text-light/80 dark:text-text-dark/80 hover:bg-black/5 dark:hover:bg-white/5" href="#">
          <span className="material-symbols-outlined">settings</span>
          <p className="text-sm font-medium">Ajustes</p>
        </a>
        <div className="flex items-center gap-3 border-t border-border-light dark:border-border-dark pt-4">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB5JjLGTsvoF6wkx9Crc2Ef8COOqIxZsLBRMHgORoKbVxFU6_Gm5eNNYDmnHpM0tmb3OTSOmcIcEoV21ij61dpDAeCZvKT8GN9XknOjE_N_Dk3EzWG1Cnj5iJgFzrwfxlJp6BkW5ZwCG3VnU_Q5hmyCrQMRvOT2WSzAuJ3LRAe9_x6uFbHLhaktRz3P8LyRGuscnepNADG4jV6cyKnmelq-IjQV8a-WJPo8g46gM1cwulc72yeIsUJ6TU1j4R-VTqCCFioVHr7OUw")'}}></div>
          <div className="flex flex-col">
            <h1 className="text-base font-medium leading-normal">Operador</h1>
            <p className="text-sm font-normal leading-normal text-text-light/60 dark:text-text-dark/60">Panel de Control</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
