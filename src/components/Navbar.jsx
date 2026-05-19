import { useState, useEffect } from "react";

function Navbar() {

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }

  }, []);

  const toggleDarkMode = () => {

    if (darkMode) {

      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");

    } else {

      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");

    }

    setDarkMode(!darkMode);
  };

  return (

    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-4 flex flex-col md:flex-row justify-between items-center gap-4 transition duration-300">

      <div className="text-center md:text-left">

        <h2 className="text-2xl md:text-3xl font-bold dark:text-white">
          MediCare AI Dashboard
        </h2>

        <p className="text-gray-500 dark:text-gray-300 text-sm">
          AI Powered Healthcare Analytics
        </p>

      </div>

      <div className="flex items-center gap-4">

        <button
          onClick={toggleDarkMode}
          className="bg-gray-200 dark:bg-slate-700 dark:text-white px-4 py-2 rounded-xl transition duration-300"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        <button className="text-2xl dark:text-white">
          🔔
        </button>

        <div className="flex items-center gap-2">

          <img
            src="data:image/jpeg;base64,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"
            alt="profile"
            className="w-10 h-10 rounded-full"
          />

          <div className="hidden sm:block">

            <h2 className="font-bold dark:text-white">
              shaik
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-300">
              Admin
            </p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Navbar;