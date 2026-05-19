import { Link, useLocation } from "react-router-dom";

function Sidebar() {

  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/"
    },
    {
      name: "Doctors",
      path: "/doctors"
    },
    {
      name: "Appointments",
      path: "/appointments"
    },
    {
      name: "AI Assistant",
      path: "/aichat"
    },
    
  ];

  return (

    <div className="w-64 h-screen bg-slate-900 text-white p-5 fixed hidden md:block">

      <h1 className="text-3xl font-bold mb-10 text-blue-400">
        MediCare AI
      </h1>

      <ul className="space-y-4">

        {menuItems.map((item, index) => (

          <li key={index}>

            <Link
              to={item.path}
              className={`block px-4 py-3 rounded-xl transition duration-300 ${
                location.pathname === item.path
                  ? "bg-blue-500 text-white shadow-lg"
                  : "hover:bg-slate-800 text-gray-300"
              }`}
            >
              {item.name}
            </Link>

          </li>

        ))}

      </ul>

    </div>

  );
}

export default Sidebar;