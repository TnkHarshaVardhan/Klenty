import EmptyState from "./EmptyState";
import { FaTrash, FaSyncAlt, FaCalendarAlt } from "react-icons/fa";

export default function TaskList({
  tasks,
  deleteTask,
  updateStatus,
}) {

  if (tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid gap-5">

      {tasks.map((task) => (

        <div
          key={task.id}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-5 hover:shadow-2xl transition duration-300"
        >

          <div className="flex justify-between items-start">

            <div className="w-3/4">

              <h2 className="text-2xl font-bold">
                {task.title}
              </h2>

              <p className="text-gray-600 dark:text-gray-300 mt-2">
                {task.description}
              </p>

            </div>

            <span
              className={`px-4 py-2 rounded-full text-white text-sm font-semibold

              ${
                task.status === "Pending"
                  ? "bg-yellow-500"

                  : task.status === "In Progress"

                  ? "bg-purple-600"

                  : "bg-green-600"
              }

              `}
            >

              {task.status}

            </span>

          </div>

          <div className="flex justify-between items-center mt-6">

            <div className="flex items-center gap-2 text-gray-500">

              <FaCalendarAlt />

              <small>

                ID : {task.id}

              </small>

            </div>

            <div className="flex gap-3">

              <button
                onClick={() => updateStatus(task)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >

                <FaSyncAlt />

                Status

              </button>

              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >

                <FaTrash />

                Delete

              </button>

            </div>

          </div>

        </div>

      ))}

    </div>

  );

}