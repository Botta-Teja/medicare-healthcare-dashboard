import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

function Doctors() {

  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const doctors = [
    {
      name: "Dr.Teja",
      specialization: "Cardiologist",
      experience: "10 Years Experience",
      availability: "Available Today",
      image: "https://i.postimg.cc/vmcm85WB/Whats-App-Image-2026-05-19-at-9-09-43-PM.jpg"
    },
    {
      name: "Dr. Likith",
      specialization: "Neurologist",
      experience: "7 Years Experience",
      availability: "Available Tomorrow",
      image: "https://i.postimg.cc/90p2YfG8/Whats-App-Image-2026-05-19-at-9-08-59-PM.jpg"
    },
    {
      name: "Dr. Bhanu",
      specialization: "Pediatrician",
      experience: "5 Years Experience",
      availability: "Available Today",
      image: "https://i.postimg.cc/mk0DKkcT/Whats-App-Image-2026-05-19-at-9-10-14-PM.jpg"
    }
  ];

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <MainLayout>

      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">

        <h1 className="text-4xl font-bold dark:text-white">
          Doctors
        </h1>

        <input
          type="text"
          placeholder="Search doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-lg outline-none dark:bg-slate-800 dark:text-white dark:border-slate-600"
        />

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredDoctors.map((doctor, index) => (

          <div
            key={index}
            className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >

            <img
              src={doctor.image}
              alt="doctor"
              className="w-24 h-24 rounded-full mx-auto"
            />

            <h2 className="text-2xl font-semibold text-center mt-4 dark:text-white">
              {doctor.name}
            </h2>

            <p className="text-gray-500 dark:text-gray-300 text-center">
              {doctor.specialization}
            </p>

            <button
              onClick={() => setSelectedDoctor(doctor)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg mt-5 w-full"
            >
              View Profile
            </button>

          </div>

        ))}

      </div>

      {selectedDoctor && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl w-[400px] relative">

            <button
              onClick={() => setSelectedDoctor(null)}
              className="absolute top-4 right-4 text-2xl dark:text-white"
            >
              ✖
            </button>

            <img
              src={selectedDoctor.image}
              alt="doctor"
              className="w-28 h-28 rounded-full mx-auto"
            />

            <h2 className="text-3xl font-bold text-center mt-4 dark:text-white">
              {selectedDoctor.name}
            </h2>

            <p className="text-center text-gray-500 dark:text-gray-300 mt-2">
              {selectedDoctor.specialization}
            </p>

            <div className="mt-6 space-y-4 dark:text-white">

              <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-xl">
                {selectedDoctor.experience}
              </div>

              <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-xl">
                {selectedDoctor.availability}
              </div>

            </div>

            <button className="bg-green-500 text-white px-6 py-3 rounded-xl w-full mt-6">
              Book Consultation
            </button>

          </div>

        </div>

      )}

    </MainLayout>
  );
}

export default Doctors;