import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { motion } from "framer-motion";

function Appointments() {

  const [appointments, setAppointments] = useState([]);

  const addAppointment = () => {

    const newAppointment = {
      patient: "Harshith",
      doctor: "Dr. Likith",
      date: "20 May 2026",
      status: "Confirmed"
    };

    setAppointments([...appointments, newAppointment]);
  };

  return (

    <MainLayout>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >

        {/* Header */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <h1 className="text-3xl md:text-5xl font-bold dark:text-white">
            Appointments
          </h1>

          <button
            onClick={addAppointment}
            className="bg-blue-500 hover:bg-blue-600 transition text-white px-4 md:px-6 py-3 rounded-xl w-full md:w-auto"
          >
            + Book Appointment
          </button>

        </div>

        {/* Empty State */}

        {appointments.length === 0 ? (

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 md:p-16 text-center transition duration-300">

            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              alt="empty"
              className="w-32 md:w-40 mx-auto mb-6"
            />

            <h2 className="text-2xl md:text-3xl font-bold mb-4 dark:text-white">
              No Appointments Yet
            </h2>

            <p className="text-gray-500 dark:text-gray-300 mb-6 text-sm md:text-base">
              Start by booking your first patient appointment.
            </p>

            <button
              onClick={addAppointment}
              className="bg-green-500 hover:bg-green-600 transition text-white px-6 py-3 rounded-xl w-full md:w-auto"
            >
              Book Now
            </button>

          </div>

        ) : (

          <div className="space-y-6">

            {appointments.map((appointment, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-4 md:p-6 transition duration-300 overflow-hidden"
              >

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                  {/* Left Side */}

                  <div className="space-y-3">

                    <div>

                      <h2 className="text-xl md:text-2xl font-bold dark:text-white break-words">
                        {appointment.patient}
                      </h2>

                      <p className="text-gray-500 dark:text-gray-300 text-sm md:text-base">
                        Patient Name
                      </p>

                    </div>

                    <div>

                      <h3 className="text-lg font-semibold text-blue-500">
                        {appointment.doctor}
                      </h3>

                      <p className="text-gray-500 dark:text-gray-300 text-sm">
                        Assigned Doctor
                      </p>

                    </div>

                    <div>

                      <p className="text-gray-700 dark:text-gray-200 font-medium">
                        📅 {appointment.date}
                      </p>

                    </div>

                  </div>

                  {/* Right Side */}

                  <div className="flex flex-col items-start md:items-end gap-4">

                    <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold">
                      {appointment.status}
                    </span>

                    <button className="bg-blue-500 hover:bg-blue-600 transition text-white px-5 py-2 rounded-xl w-full md:w-auto">
                      View Details
                    </button>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        )}

      </motion.div>

    </MainLayout>

  );
}

export default Appointments;