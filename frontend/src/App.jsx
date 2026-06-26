import { useEffect, useState } from "react";
import API from "./services/api";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Loading from "./components/Loading";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});

  const [loading, setLoading] = useState(true);

  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const [sort, setSort] = useState("Newest");

  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  async function loadData(showLoading = false) {

    try {

      if (showLoading) setLoading(true);

      const taskRes = await API.get("/tasks");

      const statRes = await API.get("/stats");

      setTasks(taskRes.data);

      setStats(statRes.data);

    } catch (error) {

      toast.error("Unable to fetch tasks");

    } finally {

      if (showLoading) setLoading(false);

    }

  }

  useEffect(() => {

    loadData(true);

  }, []);

  useEffect(() => {

    if (dark) {

      document.documentElement.classList.add("dark");

      localStorage.setItem("theme", "dark");

    } else {

      document.documentElement.classList.remove("dark");

      localStorage.setItem("theme", "light");

    }

  }, [dark]);

  async function addTask(task) {

    try {

      await API.post("/tasks", task);

      toast.success("Task Added");

      loadData();

    } catch {

      toast.error("Failed to add task");

    }

  }

  function confirmDelete(id) {
    setDeleteId(id);
    setShowConfirm(true);
  }

  async function handleDelete() {
    if (!deleteId) return;
    try {
      await API.delete(`/tasks/${deleteId}`);
      toast.success("Task Deleted");
      loadData();
    } catch {
      toast.error("Delete Failed");
    } finally {
      setShowConfirm(false);
      setDeleteId(null);
    }
  }

  async function updateStatus(task) {

    let next = "Pending";

    if (task.status === "Pending")
      next = "In Progress";

    else if (task.status === "In Progress")
      next = "Completed";

    try {

      await API.put(`/tasks/${task.id}`, {

        title: task.title,

        description: task.description,

        status: next

      });

      toast.success("Status Updated");

      loadData();

    } catch {

      toast.error("Update Failed");

    }

  }
    const filteredTasks = tasks
    .filter((task) => {
      const matchSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchFilter =
        filter === "All" || task.status === filter;

      return matchSearch && matchFilter;
    })
    .sort((a, b) => {
      if (sort === "Newest") {
        return b.id - a.id;
      }
      return a.id - b.id;
    });

  if (loading) {
    return <Loading />;
  }

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        dark
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <div className="max-w-7xl mx-auto p-6">

        <Navbar
          dark={dark}
          setDark={setDark}
        />

        <Dashboard stats={stats} />

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-5 mb-6">

          <div className="grid md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="🔍 Search Tasks..."
              className="border rounded-lg p-3 text-black"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="border rounded-lg p-3 text-black"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <select
              className="border rounded-lg p-3 text-black"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option>Newest</option>
              <option>Oldest</option>
            </select>

          </div>

        </div>

        <TaskForm addTask={addTask} />

        <TaskList
          tasks={filteredTasks}
          deleteTask={confirmDelete}
          updateStatus={updateStatus}
        />

      </div>

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl border border-gray-100 dark:border-gray-700 transform scale-100 transition-all duration-300">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Delete Task
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Are you sure you want to delete this task? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowConfirm(false);
                  setDeleteId(null);
                }}
                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium transition duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium transition duration-200"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;