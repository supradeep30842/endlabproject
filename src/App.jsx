import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ----------------------- MAIN APP ----------------------- //
export default function App() {
  return (
    <BrowserRouter>
      <MainLayout />
      <ToastContainer position="top-right" />
    </BrowserRouter>
  );
}

// ----------------------- MAIN LAYOUT ----------------------- //
function MainLayout() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 transition-all">

        {/* SIDEBAR */}
        <aside className="w-64 bg-white dark:bg-gray-800 shadow-2xl p-6 hidden md:block">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            🎓 Student Panel
          </h1>

          <nav className="space-y-4 text-lg">
            <SidebarLink to="/" text="🏠 Dashboard" />
            <SidebarLink to="/students" text="📘 Students" />
            <SidebarLink to="/add" text="➕ Add Student" />
            <SidebarLink to="/settings" text="⚙️ Settings" />
          </nav>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="mt-10 w-full py-2 bg-gray-700 text-white rounded-lg hover:bg-black"
          >
            🌙 Toggle Dark Mode
          </button>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-8 flex justify-center items-start">
          <div className="w-full max-w-4xl">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/add" element={<AddStudent />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>

            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}

// ----------------------- SIDEBAR LINK ----------------------- //
function SidebarLink({ to, text }) {
  return (
    <Link
      to={to}
      className="block px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white"
    >
      {text}
    </Link>
  );
}

// ----------------------- FOOTER ----------------------- //
function Footer() {
  return (
    <p className="text-center mt-10 text-gray-600 dark:text-gray-300">
      © 2025 Student Birthday Reminder App
    </p>
  );
}

// ----------------------- AGE CALCULATION ----------------------- //
function calculateAge(dob) {
  const today = new Date();
  const birth = new Date(dob);
  let age = today.getFullYear() - birth.getFullYear();

  const month = today.getMonth() - birth.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

// ----------------------- SAMPLE DATA ----------------------- //
const students = [
  { id: 1, name: "John Doe", dob: "2001-11-28" },
  { id: 2, name: "Amit Patel", dob: "1999-11-28" },
  { id: 3, name: "Sneha Reddy", dob: "2002-12-05" },
];

// ----------------------- DASHBOARD PAGE ----------------------- //
function Dashboard() {
  const today = new Date().toISOString().slice(5, 10);

  const todayBirthdays = students.filter(
    (s) => new Date(s.dob).toISOString().slice(5, 10) === today
  );

  useEffect(() => {
    todayBirthdays.forEach((s) =>
      toast.success(`🎉 Today is ${s.name}'s Birthday!`)
    );
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl w-full">
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
        🎂 Dashboard
      </h2>

      <h3 className="text-2xl font-semibold dark:text-white mb-4">
        Today's Birthdays
      </h3>

      {todayBirthdays.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No birthdays today.</p>
      ) : (
        todayBirthdays.map((s) => (
          <p key={s.id} className="text-lg dark:text-white">
            🎉 {s.name} — Age: {calculateAge(s.dob)}
          </p>
        ))
      )}
    </div>
  );
}

// ----------------------- STUDENTS PAGE ----------------------- //
function Students() {
  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl w-full">
      <h2 className="text-4xl font-bold dark:text-white mb-6">📘 Students</h2>

      {students.map((s) => (
        <div
          key={s.id}
          className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg mb-4"
        >
          <p className="text-xl dark:text-white">{s.name}</p>
          <p className="text-gray-600 dark:text-gray-300">
            DOB: {s.dob} — Age: {calculateAge(s.dob)}
          </p>
        </div>
      ))}
    </div>
  );
}

// ----------------------- ADD STUDENT ----------------------- //
function AddStudent() {
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    toast.success("Student added! (Demo only)");
    navigate("/students");
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl w-full">
      <h2 className="text-4xl font-bold dark:text-white mb-6">➕ Add Student</h2>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full p-3 bg-gray-200 dark:bg-gray-700 rounded-lg dark:text-white"
          type="text"
          placeholder="Student Name"
          required
        />

        <input
          className="w-full p-3 bg-gray-200 dark:bg-gray-700 rounded-lg dark:text-white"
          type="date"
          required
        />

        <button
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-800"
        >
          Add Student
        </button>
      </form>
    </div>
  );
}

// ----------------------- SETTINGS PAGE ----------------------- //
function Settings() {
  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl w-full">
      <h2 className="text-4xl font-bold dark:text-white mb-6">⚙️ Settings</h2>
      <p className="text-gray-600 dark:text-gray-300">
        Settings options coming soon...
      </p>
    </div>
  );
}
