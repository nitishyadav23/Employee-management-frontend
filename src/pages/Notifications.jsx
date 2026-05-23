import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { ArrowLeft, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Notifications = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const employeeToken = localStorage.getItem("employeeToken");
  const navigate = useNavigate();

  const fetchNotifications = useCallback(async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/task/employee`, {
        headers: {
          Authorization: `Bearer ${employeeToken}`,
        },
      });
      setTasks(res.data.taskList || []);
    } catch (err) {
      console.error(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }, [employeeToken]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <main className="min-h-screen bg-slate-950 text-white px-4 py-6">
      <div className="mx-auto max-w-4xl">
        <header className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-500/15 text-emerald-300">
              <Bell size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-semibold">Notifications</h1>
              <p className="text-sm text-white/50">Latest task updates assigned to you</p>
            </div>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
          >
            <ArrowLeft size={16} />
            Back
          </button>
        </header>

        <section className="mt-6 space-y-3">
          {loading ? (
            <p className="rounded-lg border border-white/10 bg-white/5 p-4 text-white/60">
              Loading notifications...
            </p>
          ) : tasks.length === 0 ? (
            <p className="rounded-lg border border-white/10 bg-white/5 p-4 text-white/60">
              No task notifications yet.
            </p>
          ) : (
            tasks.slice().reverse().map((task) => (
              <article
                key={task._id}
                className="rounded-lg border border-white/10 bg-white/5 p-4 shadow-lg"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="font-medium text-white">{task.title}</h2>
                    <p className="mt-1 text-sm text-white/60">{task.description}</p>
                  </div>
                  <span className="w-fit rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                    {task.category}
                  </span>
                </div>
                <p className="mt-3 text-xs text-white/45">
                  Due {new Date(task.date).toLocaleDateString()}
                </p>
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
}

export default Notifications
