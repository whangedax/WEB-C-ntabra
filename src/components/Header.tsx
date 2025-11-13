// src/components/Header.tsx
import React from 'react';

const Header = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-border-light dark:border-border-dark px-8 py-4 bg-card-light dark:bg-card-dark shrink-0">
      <div className="flex items-center gap-4">
        {/* Page title will be passed as a prop */}
      </div>
      <div className="flex flex-1 justify-end gap-4">
        <label className="flex flex-col min-w-40 !h-10 w-full max-w-sm">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
            <div className="flex items-center justify-center pl-3 pr-2 bg-background-light dark:bg-background-dark rounded-l-lg">
              <span className="material-symbols-outlined text-text-light/60 dark:text-text-dark/60">search</span>
            </div>
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg border-none bg-background-light dark:bg-background-dark focus:outline-0 focus:ring-0 h-full placeholder:text-text-light/60 dark:placeholder:text-text-dark/60 pl-1 text-base font-normal leading-normal" placeholder="Buscar por ID de pedido, cliente..." value=""/>
          </div>
        </label>
        <button className="flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-transparent hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDTmlybPYisMIis8D68qovsPB6PgIiYDknzCLmh-7EFFmPi43DkJXgc99jKgk-0yvrcB76aLj6hGVEf2h85LCjOu9IFb0tbrF0HDaAePWNR32QAh31ZPndOXN8g6ZlyfjZd7qXd3fPIZGHUNM9hw_r7784CXrBNU7lLX9TdVpfnIs83CMy8OWI9Cxt1LvW2a-gh8Mrrc8THmxsdO4ZOCcwl0ULJVRNSwNKOx01cD2CuiBJu358VYz0M2kAixeI2T06jQsyddgWnJQ")'}}></div>
      </div>
    </header>
  );
};

export default Header;
