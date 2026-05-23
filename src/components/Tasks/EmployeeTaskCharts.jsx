import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import DetailedTaskView from "./DetailedTaskView";

const EmployeeTaskList = () => {
  const [taskList, setTaskList] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const adminToken = localStorage.getItem("adminToken");

  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/task`, {
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });
      setTaskList(res.data.taskList || []);
    } catch (err) {
      console.error(err);
    }
  }, [adminToken]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="bg-[#0f172a] text-white min-h-screen p-4">
      <h2 className="text-xl font-bold text-center text-sky-400 mb-6">
        📋 All Tasks
      </h2>

      {/* Task Table */}
      <div className="overflow-x-auto rounded-lg border border-[#334155]">
        <table className="min-w-full text-sm">
          <thead className="bg-[#1e293b] text-sky-300">
            <tr>
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2">Category</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Assigned Employees</th>
            </tr>
          </thead>
          <tbody>
            {taskList.slice().reverse().map((task) => (
              <tr
                key={task._id}
                className="border-b border-[#334155] hover:bg-[#1e293b] cursor-pointer"
                onClick={() => setSelectedTask(task)}
              >
                <td className="px-4 py-2">{task.title}</td>
                <td className="px-4 py-2">{task.category}</td>
                <td
                  className={`px-4 py-2 capitalize ${task.status === "completed"
                      ? "text-green-400"
                      : task.status === "failed"
                        ? "text-red-400"
                        : "text-yellow-400"
                    }`}
                >
                  {task.status}
                </td>
                <td className="px-4 py-2">
                  {new Date(task.date).toLocaleDateString()}
                </td>
                <td className="px-4 py-2">
                  {task.assignedTo
                    ?.map((a) => a.employee?.username || "Unknown")
                    .join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Task Detail Modal */}
      {selectedTask && (
        <DetailedTaskView selectedTask={selectedTask} setSelectedTask={setSelectedTask} />
      )}

    </div>
  );
};

export default EmployeeTaskList;
