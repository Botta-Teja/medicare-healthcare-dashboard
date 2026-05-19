import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {

  return (

    <div className="flex bg-slate-100 dark:bg-slate-900 transition duration-300">

      <Sidebar />

      <div className="ml-64 w-full min-h-screen p-10 text-black dark:text-white transition duration-300">

        {children}

        <footer className="mt-10 text-center text-gray-500 dark:text-gray-300 text-sm">
          © 2026 MediCare AI Dashboard. All rights reserved.
        </footer>

      </div>

    </div>

  );
}

export default MainLayout;