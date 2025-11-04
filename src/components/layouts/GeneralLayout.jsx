"use client";

import { Header } from "./Header";

export const GeneralLayout = ({ children }) => {
  return (
    <div className="flex">
      <Header />
      <main className="flex-1 ml-0 md:ml-64 p-4 bg-white dark:bg-slate-900 min-h-screen">
        {children}
      </main>
    </div>
  );
};
