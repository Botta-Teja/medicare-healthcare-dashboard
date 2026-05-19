import { useState } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import MainLayout from "../layouts/MainLayout";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

function Dashboard() {

  const [appointmentsBooked, setAppointmentsBooked] = useState(false);

  const data = [
    {
      month: "Week 1",
      patients: 2,
    },
    {
      month: "Week 2",
      patients: 5,
    },
    {
      month: "Week 3",
      patients: 8,
    },
    {
      month: "Week 4",
      patients: 12,
    },
  ];

  const handleGenerateDemo = () => {
    setAppointmentsBooked(true);
  };

  return (

    <MainLayout>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >

        <Navbar />

        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-8">

          <div>

            <h1 className="text-3xl md:text-4xl font-bold dark:text-white">
              Healthcare Dashboard
            </h1>

            <p className="text-gray-500 dark:text-gray-300 mt-2 text-sm md:text-base">
              Monitor appointments, AI consultations and healthcare analytics.
            </p>

          </div>

          {!appointmentsBooked && (

            <button
              onClick={handleGenerateDemo}
              className="bg-blue-500 hover:bg-blue-600 transition text-white px-4 md:px-6 py-3 rounded-xl w-full lg:w-auto"
            >
              Generate Demo Analytics
            </button>

          )}

        </div>

        {!appointmentsBooked ? (

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 md:p-16 text-center transition duration-300">

            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              alt="empty"
              className="w-32 md:w-48 mx-auto mb-8"
            />

            <h2 className="text-2xl md:text-3xl font-bold dark:text-white mb-4">
              No Analytics Available Yet
            </h2>

            <p className="text-gray-500 dark:text-gray-300 max-w-xl mx-auto mb-8 text-sm md:text-base">
              Your healthcare analytics and KPI insights will appear after appointments and AI consultations are generated.
            </p>

            <button
              onClick={handleGenerateDemo}
              className="bg-green-500 hover:bg-green-600 transition text-white px-6 md:px-8 py-4 rounded-xl w-full md:w-auto"
            >
              Generate Sample Healthcare Data
            </button>

          </div>

        ) : (

          <>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">

                <h2 className="text-lg md:text-xl font-semibold dark:text-white">
                  Total Patients
                </h2>

                <p className="text-3xl md:text-4xl font-bold text-blue-500 mt-4">
                  12
                </p>

                <p className="text-green-500 mt-2 text-sm">
                  Active healthcare monitoring
                </p>

              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">

                <h2 className="text-lg md:text-xl font-semibold dark:text-white">
                  Appointments
                </h2>

                <p className="text-3xl md:text-4xl font-bold text-green-500 mt-4">
                  8
                </p>

                <p className="text-green-500 mt-2 text-sm">
                  Successfully scheduled
                </p>

              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">

                <h2 className="text-lg md:text-xl font-semibold dark:text-white">
                  AI Consultations
                </h2>

                <p className="text-3xl md:text-4xl font-bold text-purple-500 mt-4">
                  15
                </p>

                <p className="text-blue-500 mt-2 text-sm">
                  AI assistance completed
                </p>

              </div>

            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-10">

              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">

                <h2 className="text-xl md:text-2xl font-bold mb-6 dark:text-white">
                  Healthcare KPI
                </h2>

                <div className="space-y-6">

                  <div>

                    <div className="flex justify-between mb-2 dark:text-white text-sm md:text-base">
                      <span>Appointment Completion</span>
                      <span>85%</span>
                    </div>

                    <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3">
                      <div className="bg-blue-500 h-3 rounded-full w-[85%]"></div>
                    </div>

                  </div>

                  <div>

                    <div className="flex justify-between mb-2 dark:text-white text-sm md:text-base">
                      <span>AI Consultation Accuracy</span>
                      <span>92%</span>
                    </div>

                    <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3">
                      <div className="bg-green-500 h-3 rounded-full w-[92%]"></div>
                    </div>

                  </div>

                  <div>

                    <div className="flex justify-between mb-2 dark:text-white text-sm md:text-base">
                      <span>Doctor Availability</span>
                      <span>74%</span>
                    </div>

                    <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3">
                      <div className="bg-purple-500 h-3 rounded-full w-[74%]"></div>
                    </div>

                  </div>

                </div>

              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">

                <h2 className="text-xl md:text-2xl font-bold mb-6 dark:text-white">
                  Recent Activities
                </h2>

                <div className="space-y-5 dark:text-white text-sm md:text-base">

                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <p>New healthcare appointment scheduled</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <p>AI assistant completed patient analysis</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <p>Doctor consultation successfully completed</p>
                  </div>

                </div>

              </div>

            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-4 md:p-6 mt-10">

              <h2 className="text-xl md:text-2xl font-bold mb-6 dark:text-white">
                Patient Growth Analytics
              </h2>

              <div className="h-[250px] md:h-[350px]">

                <ResponsiveContainer width="100%" height="100%">

                  <LineChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                    />

                    <YAxis
                      stroke="#94a3b8"
                    />

                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="patients"
                      stroke="#3b82f6"
                      strokeWidth={4}
                    />

                  </LineChart>

                </ResponsiveContainer>

              </div>

            </div>

          </>

        )}

      </motion.div>

    </MainLayout>

  );
}

export default Dashboard;