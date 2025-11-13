// src/app/orders/layout.tsx
import React from 'react';

const OrdersLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 w-full border-b border-border-light dark:border-border-dark bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <svg className="text-primary h-8 w-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_6_319)">
                  <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z" fill="currentColor"></path>
                </g>
                <defs><clipPath id="clip0_6_319"><rect fill="white" height="48" width="48"></rect></clipPath></defs>
              </svg>
              <h1 className="text-xl font-bold">Gestión de Pedidos</h1>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Dashboard</a>
              <a className="text-sm font-medium text-primary" href="#">Pedidos</a>
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Clientes</a>
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Reportes</a>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-text-light-primary text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                <span className="truncate">Nuevo Pedido</span>
              </button>
              <button className="p-2 rounded-full hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined text-text-light-primary dark:text-dark-primary">notifications</span>
              </button>
              <button className="p-2 rounded-full hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined text-text-light-primary dark:text-dark-primary">settings</span>
              </button>
              <div className="ml-2">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1YRLJqwEDyKGpNQzvKonyOH4hCr5dH69JaFsvXwPPjEmDeips9wfPMVmUJn7ijLGyabc431FCyGqlKuXhgZaEsMjfsfw4dXCoNI6_5g4l9HZI1OdJ2DG9t9gHbQzNAdDdVIatSlQtORY0m7Ociypb5HBKyfOOCGL3okMzG0hbNSS283O0TUJICNUgK-MciyWq0SNlnnBctMWeP104GWM8nzKN9fBOY0kb2MQixKrZUMUPWopr9uFi-e48gCjgg3bh0r0_sDUYZA")'}}></div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="container mx-auto flex-1 p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
};

export default OrdersLayout;
