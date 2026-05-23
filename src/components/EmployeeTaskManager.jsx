import axios from "axios";
import { useCallback, useEffect, useState } from "react";


const EmployeeTaskManager = () => {
  const employeeToken = localStorage.getItem("employeeToken");

  const [employeeData, setEmployeeData] = useState(null);
  const [taskList, setTaskList] = useState([]);
  const [activeTab, setActiveTab] = useState("assigned");
  const [quickFilter, setQuickFilter] = useState(null);

  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitTaskId, setSubmitTaskId] = useState(null);
  const [workLink, setWorkLink] = useState("");

  const getEmployeeId = () => employeeData?._id;

  const fetchTask = useCallback(async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/task/employee`,
        { headers: { Authorization: `Bearer ${employeeToken}` } }
      );
      setTaskList(res.data.taskList);
    } catch (err) {
      console.error(err.response || err.message);
    }
  }, [employeeToken]);

  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/employees/me`,
        { headers: { Authorization: `Bearer ${employeeToken}` } }
      );
      setEmployeeData(res.data.employees);
      fetchTask();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }, [employeeToken, fetchTask]);

  const handleAction = async (action, taskId) => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/task/${action}-task/${taskId}/${getEmployeeId()}`,
        {},
        { headers: { Authorization: `Bearer ${employeeToken}` } }
      );
      fetchTask();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Filtering logic
  const filteredTasks = taskList.filter((task) => {
    const emp = task.assignedTo.find((a) => a.employee._id === getEmployeeId());
    if (!emp) return false;

    // Tab based filter
    let tabMatch = false;
    if (activeTab === "assigned") tabMatch = !emp.accepted && !emp.rejected;
    if (activeTab === "working") tabMatch = emp.accepted && !emp.completed;
    if (activeTab === "completed") tabMatch = emp.completed;
    if (activeTab === "rejected") tabMatch = emp.rejected;

    // Quick filter logic
    if (quickFilter === "dueToday") {
      const today = new Date().toDateString();
      return tabMatch && new Date(task.date).toDateString() === today;
    }
    if (quickFilter === "highPriority") {
      return tabMatch && task.priority === "High";
    }

    return tabMatch;
  });

  const tabColors = {
    assigned: "bg-yellow-500/20 text-yellow-300",
    working: "bg-blue-500/20 text-blue-300",
    completed: "bg-green-500/20 text-green-300",
    rejected: "bg-red-500/20 text-red-300",
  };

  const handleProgressChange = async (taskId, value) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/task/update-progress/${taskId}/${getEmployeeId()}`,
        { progress: value },
        { headers: { Authorization: `Bearer ${employeeToken}` } }
      );

      // If progress is 100, open the submit modal
      if (value === 100) {
        setSubmitTaskId(taskId);
        setShowSubmitModal(true);
      }

      fetchTask(); // refresh UI
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handleSubmitTask = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/task/complete-task/${submitTaskId}/${getEmployeeId()}`,
        { workLink },
        { headers: { Authorization: `Bearer ${employeeToken}` } }
      );

      setShowSubmitModal(false);
      setWorkLink("");
      setSubmitTaskId(null);
      fetchTask();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };


  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Tasks card */}
      <div className="lg:col-span-2 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md shadow-lg">
        <div className="p-5 sm:p-7">
          {/* Tabs */}
          <div className="flex gap-3 border-b border-white/10 pb-3 mb-6 overflow-x-auto">
            {["assigned", "working", "completed", "rejected"].map((tab) => (
              <button
                key={tab}
                className={`capitalize px-5 py-2 rounded-xl font-medium transition-all backdrop-blur-md 
                  ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-lg"
                      : "bg-white/10 text-white/70 hover:bg-white/20"
                  }`}
                onClick={() => {
                  setActiveTab(tab);
                  setQuickFilter(null);
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Task List */}
          {filteredTasks.length === 0 ? (
            <p className="text-center text-white/60 py-6">
              No tasks in this section.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                {filteredTasks.map((task) => {
                  const emp = task.assignedTo.find(
                    (a) => a.employee._id === getEmployeeId()
                  );
                  return (
                    <div
                      key={task._id}
                      className="p-5 border border-white/10 rounded-2xl shadow-lg bg-white/10 backdrop-blur-md hover:shadow-2xl hover:bg-white/20 transition-all flex flex-col"
                    >
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-semibold text-lg text-white">
                          {task.title}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${tabColors[activeTab]}`}
                        >
                          {activeTab}
                        </span>
                      </div>
                      <p className="text-sm text-white/70 mb-4">
                        {task.description}
                      </p>
                      <p className="text-xs text-white/50 mb-4">
                        Due: {new Date(task.date).toLocaleDateString()}
                      </p>

                      {/* Progress bar for all tabs if progress > 0 */}
                      {emp.progress > 0 && activeTab !== "completed" && (
                        <div className="mb-4">
                          <label className="block mb-1 text-white">
                            Progress: {emp.progress || 0}%
                          </label>
                          <div className="w-full h-4 bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-green-500 transition-all duration-300"
                              style={{ width: `${emp.progress || 0}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Show completed date if task is completed */}
                      {activeTab === "completed" && emp.completedDate && (
                        <div className="mb-4">
                          <p className="text-xs text-green-400">
                            Completed on: {new Date(emp.completedDate).toLocaleDateString()}
                          </p>
                          {emp.workLink && (
                            <a
                              href={emp.workLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-blue-400 hover:underline ml-1"
                            >
                              View Work
                            </a>
                          )}
                        </div>
                      )}

                      {activeTab === "assigned" && (
                        <div className="mt-auto flex gap-2">
                          <button
                            className="flex-1 px-3 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white transition"
                            onClick={() => handleAction("accept", task._id)}
                          >
                            Accept
                          </button>
                          <button
                            className="flex-1 px-3 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition"
                            onClick={() => handleAction("reject", task._id)}
                          >
                            Reject
                          </button>
                        </div>
                      )}

                      {activeTab === "working" && (
                        <div className="mt-auto">
                          {/* Progress Slider */}
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={emp.progress || 0}
                            onChange={(e) =>
                              handleProgressChange(task._id, parseInt(e.target.value))
                            }
                            className="w-full mb-3 cursor-pointer"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}

            </div>
          )}
          {showSubmitModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-black rounded-xl p-6 shadow-lg w-96">
                <h2 className="text-lg font-semibold mb-4">Submit Task</h2>
                <p className="text-sm mb-3">Please provide the work link for this task:</p>
                <input
                  type="url"
                  value={workLink}
                  onChange={(e) => setWorkLink(e.target.value)}
                  placeholder="https://example.com/work"
                  className="w-full p-2 text-black bg-white text-base border rounded mb-4"
                />

                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setShowSubmitModal(false)}
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmitTask}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                    disabled={!workLink.trim()}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions Panel */}
      <aside className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-5 sm:p-7 shadow-lg">
        <h3 className="text-base font-semibold tracking-tight text-white">
          Quick Actions
        </h3>
        <div className="mt-5 grid gap-3">
          <button
            onClick={() => {
              setActiveTab("completed");
              setQuickFilter(null);
            }}
            className="w-full rounded-xl px-4 py-2 border border-white/10 bg-white/10 hover:bg-white/20 text-sm text-white transition"
          >
            View Completed
          </button>
          <button
            onClick={() => {
              setActiveTab("working");
              setQuickFilter("dueToday");
            }}
            className="w-full rounded-xl px-4 py-2 border border-white/10 bg-white/10 hover:bg-white/20 text-sm text-white transition"
          >
            Due Today
          </button>
          <button
            onClick={() => {
              setActiveTab("working");
              setQuickFilter("highPriority");
            }}
            className="w-full rounded-xl px-4 py-2 border border-white/10 bg-white/10 hover:bg-white/20 text-sm text-white transition"
          >
            High Priority
          </button>
        </div>

        <div className="mt-7">
          <h4 className="text-xs uppercase tracking-wider text-white/60">
            Tips
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>• Use filters to focus on what matters today.</li>
            <li>• Keep tasks short with clear owners and due dates.</li>
            <li>• Review completed items at day end.</li>
          </ul>
        </div>
      </aside>
    </section>
  );
};

export default EmployeeTaskManager;

