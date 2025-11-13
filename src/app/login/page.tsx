// src/app/login/page.tsx
import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Operator Login',
};

const LoginPage = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden" style={{fontFamily: 'Inter, "Noto Sans", sans-serif'}}>
      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1 justify-center items-center py-5 px-4 sm:px-6 lg:px-8">
          <div className="layout-content-container flex flex-col max-w-6xl w-full flex-1">
            <div className="w-full grow bg-background-light dark:bg-background-dark @container grid grid-cols-1 md:grid-cols-2 rounded-xl overflow-hidden shadow-2xl shadow-black/20">
              <div className="relative flex-col items-center justify-center bg-gray-900 hidden md:flex">
                <div className="w-full h-full bg-center bg-no-repeat bg-cover aspect-auto" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuARYQKy6_CpkeFde6uzINJ9UKEpgE3v9Pu4ytmFDAZvXFkYhDh3dFJaycRKl-CKhsXZ8c4H4eGdAKZr2JC92m8VSdORdouuSIPXkl0ryDdSWTKMJ6HWglLZffeIHH3O-DL_ykdD_5ixQgiRGrMbmrArf0nHhzAE4t-t9k7-Men0XkevQnmerjF3Y3qcd9J26mQkjNN45YCvA0b27pqqyGm4FQwvBTRHoTz42LAT4zroOry2dhflBSYMU3sIUOHMuic0w_ai9l7eiA")', filter: 'brightness(0.5)'}}></div>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute bottom-10 left-10 p-4">
                  <h2 className="text-white text-4xl font-bold leading-tight">Order Management Hub</h2>
                  <p className="text-gray-300 mt-2 text-lg">Streamlining your operations from start to finish.</p>
                </div>
              </div>
              <div className="w-full bg-[#111814] p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
                <div className="flex flex-col items-center mb-8">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-[#111814]" style={{fontSize: '36px'}}>widgets</span>
                  </div>
                  <div className="text-center">
                    <p className="text-white tracking-light text-[32px] font-bold leading-tight">Operator Login</p>
                    <p className="text-[#9db8a8] text-base font-normal leading-normal mt-1">Welcome back. Please enter your credentials.</p>
                  </div>
                </div>
                <div className="w-full max-w-sm mx-auto flex flex-col gap-6">
                  <div className="flex flex-col gap-4">
                    <label className="flex flex-col w-full">
                      <p className="text-white text-base font-medium leading-normal pb-2">Operator ID</p>
                      <div className="relative flex w-full flex-1 items-center">
                        <span className="material-symbols-outlined text-[#9db8a8] absolute left-4 pointer-events-none">person</span>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3c5345] bg-[#1c2620] focus:border-primary h-14 placeholder:text-[#9db8a8] pl-12 pr-4 py-3 text-base font-normal leading-normal" placeholder="Enter your Operator ID" value=""/>
                      </div>
                    </label>
                    <label className="flex flex-col w-full">
                      <p className="text-white text-base font-medium leading-normal pb-2">Password</p>
                      <div className="relative flex w-full flex-1 items-center">
                        <span className="material-symbols-outlined text-[#9db8a8] absolute left-4 pointer-events-none">lock</span>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3c5345] bg-[#1c2620] focus:border-primary h-14 placeholder:text-[#9db8a8] pl-12 pr-12 py-3 text-base font-normal leading-normal" placeholder="Enter your password" type="password" value=""/>
                        <button aria-label="Toggle password visibility" className="text-[#9db8a8] absolute right-0 flex items-center justify-center h-full w-12 hover:text-white">
                          <span className="material-symbols-outlined text-2xl">visibility</span>
                        </button>
                      </div>
                    </label>
                  </div>
                  <a className="text-sm text-primary hover:underline text-right -mt-2" href="#">Forgot your password?</a>
                  <div className="flex justify-center">
                    <button className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-5 bg-primary text-[#111814] text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#111814] focus:ring-primary transition-colors duration-200">
                      <span className="truncate">Log In</span>
                    </button>
                  </div>
                </div>
                <div className="mt-12 text-center">
                  <p className="text-xs text-[#9db8a8]">© 2024 OperatorFlow. All rights reserved.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
