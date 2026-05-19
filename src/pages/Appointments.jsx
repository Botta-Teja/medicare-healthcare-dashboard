import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

function Appointments() {

  const [appointments, setAppointments] = useState([]);

  const addAppointment = () => {

    const newAppointment = {
      patient: "Rahul Kumar",
      doctor: "Dr. Sarah",
      date: "20 May 2026",
      status: "Confirmed"
    };

    setAppointments([...appointments, newAppointment]);
  };

  return (
    <MainLayout>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Appointments
        </h1>

        <button
          onClick={addAppointment}
          className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition"
        >
          + Book Appointment
        </button>
 
      </div>

      {appointments.length === 0 ? (

        <div className="bg-white rounded-xl shadow-md p-16 text-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
            alt="empty"
            className="w-40 mx-auto mb-6"
          />

          <h2 className="text-3xl font-bold mb-4">
            No Appointments Yet
          </h2>

          <p className="text-gray-500 mb-6">
            Start by booking your first patient appointment.
          </p>

          <button
            onClick={addAppointment}
            className="bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition"
          >
            Book Now
          </button>

        </div>

      ) : (

        <div className="bg-white rounded-xl shadow-md p-6">

          <table className="w-full">

            <thead>
              <tr className="border-b text-left">

                <th className="py-4">Patient</th>
                <th className="py-4">Doctor</th>
                <th className="py-4">Date</th>
                <th className="py-4">Status</th>

              </tr>
            </thead>

            <tbody>

              {appointments.map((appointment, index) => (

                <tr key={index} className="border-b">

                  <td className="py-4">
                    {appointment.patient}
                  </td>

                  <td className="py-4">
                    {appointment.doctor}
                  </td>

                  <td className="py-4">
                    {appointment.date}
                  </td>

                  <td className="py-4">

                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                      {appointment.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </MainLayout>
  );
}

export default Appointments;