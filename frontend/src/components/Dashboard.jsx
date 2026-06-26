import { FaTasks, FaClock, FaSpinner, FaCheckCircle } from "react-icons/fa";

export default function Dashboard({ stats }) {
  const cards = [
    {
      title: "Total Tasks",
      value: stats.total || 0,
      color: "bg-blue-600",
      icon: <FaTasks size={28} />
    },
    {
      title: "Pending",
      value: stats.pending || 0,
      color: "bg-yellow-500",
      icon: <FaClock size={28} />
    },
    {
      title: "In Progress",
      value: stats.progress || 0,
      color: "bg-purple-600",
      icon: <FaSpinner size={28} />
    },
    {
      title: "Completed",
      value: stats.completed || 0,
      color: "bg-green-600",
      icon: <FaCheckCircle size={28} />
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`${card.color} text-white rounded-xl shadow-lg p-5 flex justify-between items-center hover:scale-105 transition duration-300`}
        >
          <div>
            <p className="text-sm">{card.title}</p>
            <h2 className="text-3xl font-bold mt-2">{card.value}</h2>
          </div>

          <div>{card.icon}</div>
        </div>
      ))}
    </div>
  );
}