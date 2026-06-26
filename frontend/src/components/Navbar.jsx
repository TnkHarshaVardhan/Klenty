import { FaMoon, FaSun } from "react-icons/fa";

export default function Navbar({ dark, setDark }) {
  return (
    <nav className="bg-indigo-600 text-white rounded-xl shadow-lg p-5 mb-8 flex justify-between items-center">

      <div>
        <h1 className="text-3xl font-bold">
          📋 Student Mini Project Portal
        </h1>

        <p className="text-sm opacity-90">
          React + FastAPI + SQLite
        </p>
      </div>

      <button
        onClick={() => setDark(!dark)}
        className="bg-white text-black px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200"
      >
        {dark ? <FaSun /> : <FaMoon />}
        {dark ? "Light" : "Dark"}
      </button>

    </nav>
  );
}