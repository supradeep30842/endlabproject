import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { motion } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";

// ===== AGE CALCULATOR =====
function calculateAge(dob) {
  const today = new Date();
  const birth = new Date(dob);
  let age = today.getFullYear() - birth.getFullYear();
  const month = today.getMonth() - birth.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

// ===== DEFAULT INITIAL DATA =====
const initialStudents = [
  {
    id: 1,
    name: "John Doe",
    dob: "2001-11-28",
    email: "john.doe@example.com",
    phone: "+91 9876543210",
    course: "B.Tech CSE",
    address: "Hyderabad, India",
  },
  {
    id: 2,
    name: "Amit Patel",
    dob: "1999-11-28",
    email: "amit.patel@example.com",
    phone: "+91 9001234567",
    course: "BBA",
    address: "Mumbai, India",
  },
];

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout />
      <ToastContainer position="top-right" />
    </BrowserRouter>
  );
}

// -------------------- MAIN LAYOUT --------------------
function MainLayout() {
  const [darkMode, setDarkMode] = useState(false);

  // GLOBAL STORAGE STATE
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : initialStudents;
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 transition-all">

        {/* SIDEBAR */}
        <aside className="w-72 bg-white dark:bg-gray-800 shadow-2xl p-6 hidden md:flex flex-col justify-between rounded-r-2xl">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center">
              🎓 Student Panel
            </h1>

            <nav className="space-y-3 text-lg">
              <SidebarLink to="/" text="🏠 Dashboard" />
              <SidebarLink to="/students" text="📘 Students" />
              <SidebarLink to="/add" text="➕ Add Student" />
              <SidebarLink to="/settings" text="⚙️ Settings" />
            </nav>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="mt-10 w-full py-3 bg-gray-700 text-white rounded-xl hover:bg-black transition"
          >
            🌙 Toggle Dark Mode
          </button>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-10 flex justify-center items-start">
          <div className="w-full max-w-5xl space-y-10">
            <Routes>
              <Route path="/" element={<Dashboard students={students} />} />
              <Route path="/students" element={<Students students={students} />} />
              <Route path="/add" element={<AddStudent addStudent={setStudents} />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>

            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}

// -------------------- SIDEBAR LINK --------------------
function SidebarLink({ to, text }) {
  return (
    <Link
      to={to}
      className="block px-6 py-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 
      text-gray-900 dark:text-white font-medium transition shadow-sm"
    >
      {text}
    </Link>
  );
}

// -------------------- FOOTER --------------------
function Footer() {
  return (
    <p className="text-center mt-5 text-gray-600 dark:text-gray-300 text-sm">
      © 2025 Student Management System
    </p>
  );
}

// -------------------- DASHBOARD --------------------
function Dashboard({ students }) {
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-xl"
    >
      <h2 className="text-4xl font-bold dark:text-white mb-6">🎂 Dashboard</h2>

      <h3 className="text-xl font-semibold dark:text-white mb-3">Today’s Birthdays</h3>

      {todayBirthdays.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-300">No birthdays today.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {todayBirthdays.map((s) => (
            <div key={s.id} className="p-6 bg-blue-200 dark:bg-blue-900 rounded-xl shadow">
              <p className="text-xl font-bold dark:text-white">🎉 {s.name}</p>
              <p className="dark:text-gray-200">Age: {calculateAge(s.dob)}</p>
              <p className="dark:text-gray-300">Course: {s.course}</p>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

// -------------------- STUDENTS PAGE --------------------
function Students({ students }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-2xl"
    >
      <h2 className="text-4xl font-bold dark:text-white mb-8">📘 Students</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {students.map((s) => (
          <div key={s.id} className="p-6 bg-gray-100 dark:bg-gray-700 rounded-xl shadow-lg">
            <p className="text-2xl font-bold dark:text-white">{s.name}</p>
            <p className="dark:text-gray-300">DOB: {s.dob} — Age: {calculateAge(s.dob)}</p>
            <p className="dark:text-gray-300">Email: {s.email}</p>
            <p className="dark:text-gray-300">Phone: {s.phone}</p>
            <p className="dark:text-gray-300">Course: {s.course}</p>
            <p className="dark:text-gray-300">Address: {s.address}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// -------------------- ADD STUDENT PAGE --------------------
function AddStudent({ addStudent }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    course: "",
    address: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();

    addStudent((prev) => [...prev, { id: Date.now(), ...form }]);

    toast.success("Student added!");
    navigate("/students");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-xl"
    >
      <h2 className="text-4xl font-bold dark:text-white mb-8 text-center">
        ➕ Add Student
      </h2>

      <form onSubmit={submit} className="space-y-5 max-w-2xl mx-auto">
        <Input name="name" placeholder="Full Name" onChange={handleChange} />
        <Input name="dob" type="date" placeholder="Date of Birth" onChange={handleChange} />
        <Input name="email" type="email" placeholder="Email" onChange={handleChange} />
        <Input name="phone" placeholder="Phone Number" onChange={handleChange} />
        <Input name="course" placeholder="Course" onChange={handleChange} />
        <Input name="address" placeholder="Address" onChange={handleChange} />

        <button className="px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-800 transition w-full">
          Add Student
        </button>
      </form>
    </motion.div>
  );
}

// -------------------- INPUT FIELD COMPONENT --------------------
function Input({ name, type = "text", placeholder, onChange }) {
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      onChange={onChange}
      required
      className="w-full p-4 bg-gray-200 dark:bg-gray-700 rounded-xl dark:text-white text-lg 
      focus:ring-2 focus:ring-blue-400 outline-none"
    />
  );
}

// -------------------- SETTINGS --------------------
function Settings() {
  return (
    <div className="text-center dark:text-white text-2xl">
      Settings Page
    </div>
  );
}
