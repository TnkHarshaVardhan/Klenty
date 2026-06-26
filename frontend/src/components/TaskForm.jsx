import { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill all fields");
      return;
    }

    addTask({
      title,
      description,
      status: "Pending",
    });

    setTitle("");
    setDescription("");
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">

      <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">
        <FaPlusCircle className="text-blue-600" />
        Add New Task
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-4">
          <label className="block mb-2 font-semibold">
            Task Title
          </label>

          <input
            type="text"
            placeholder="Enter task title..."
            className="w-full border rounded-lg p-3 text-black focus:ring-2 focus:ring-blue-500 outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="mb-4">

          <label className="block mb-2 font-semibold">
            Description
          </label>

          <textarea
            rows="4"
            placeholder="Enter task description..."
            className="w-full border rounded-lg p-3 text-black focus:ring-2 focus:ring-blue-500 outline-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          Add Task
        </button>

      </form>

    </div>
  );
}