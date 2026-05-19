import { useState } from "react";
import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (

    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 transition duration-300">

      {/* Mobile Top Bar */}

      <div className="md:hidden flex items-center justify-between bg-white dark:bg-slate-800 p-4 shadow-md">

        <h1 className="text-2xl font-bold text-blue-500">
          MediCare AI
        </h1>

        <button
          onClick={() => setSidebarOpen(true)}
          className="text-3xl dark:text-white"
        >
          ☰
        </button>

      </div>

      {/* Mobile Sidebar Overlay */}

      {sidebarOpen && (

        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>

      )}

      {/* Sidebar */}

      <div
        className={`fixed top-0 left-0 h-full z-50 transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:block`}
      >

        <Sidebar closeSidebar={() => setSidebarOpen(false)} />

      </div>

      {/* Main Content */}

      <div className="md:ml-64 p-4 md:p-10 text-black dark:text-white transition duration-300">

        {children}

        <footer className="mt-10 text-center text-gray-500 dark:text-gray-300 text-sm">
          © 2026 MediCare AI Dashboard. All rights reserved.
        </footer>

      </div>

    </div>

  );
}

export default MainLayout;