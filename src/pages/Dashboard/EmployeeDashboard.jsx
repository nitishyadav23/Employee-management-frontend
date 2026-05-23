import { useCallback, useEffect, useState } from 'react'
import Header from '../../components/other/Header'
import axios from 'axios';
import { useNavigate } from 'react-router-dom'
import EmployeeTaskManager from '../../components/EmployeeTaskManager'

const EmployeeDashboard = () => {
  const employeeToken = localStorage.getItem('employeeToken');

  const [employeeData, setEmployeeData] = useState(null);

  const fetchData = useCallback(async()=>{
    try{
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/employees/me`,{
        headers:{
          Authorization:`Bearer ${employeeToken}`
        }
      });
      setEmployeeData(res.data.employees)
    }catch(err){
      console.error(err.response?.data || err.message)
    }
  }, [employeeToken])

  useEffect(()=>{
    fetchData();
  },[fetchData]);

  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#0B0B0C] text-white relative antialiased">
      {/* Decorative gradient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />
      </div>

      {/* Top bar */}
      <div className="sticky top-0 z-30 backdrop-blur-md bg-[#0B0B0C]/60 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
            Employee Dashboard
          </h1>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/employee/notifications')}
              className="rounded-xl px-3 sm:px-4 py-2 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
            >
              Notifications
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="relative mx-auto max-w-7xl px-6 py-8 space-y-8">
        {/* Profile / header section as a hero card */}
        <section className="rounded-2xl border border-white/10 bg-white/5 shadow-xl ring-1 ring-black/5 overflow-hidden">
          <div className="p-4 sm:p-6">
            <Header data={employeeData} />
          </div>
        </section>

        {/* Overview metrics */}

        {/* Main grid: tasks + side panel */}
        <section className="grid grid-cols-1 gap-6">
          {/* Tasks card */}
          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 shadow-xl">
            <div className="p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-medium tracking-tight">Your Tasks</h2>
                
              </div>
            <EmployeeTaskManager />

              
            </div>
          </div>

          {/* Side panel: helpful info / shortcuts */}
          {/* <aside className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 shadow-xl">
            <h3 className="text-base font-medium tracking-tight">Quick Actions</h3>
            <div className="mt-4 grid gap-3">
              <button className="w-full rounded-xl px-4 py-2 border border-white/10 bg-white/5 hover:bg-white/10 text-sm transition-colors">
                View Completed
              </button>
              <button className="w-full rounded-xl px-4 py-2 border border-white/10 bg-white/5 hover:bg-white/10 text-sm transition-colors">
                Due Today
              </button>
              <button className="w-full rounded-xl px-4 py-2 border border-white/10 bg-white/5 hover:bg-white/10 text-sm transition-colors">
                High Priority
              </button>
            </div>

            <div className="mt-6">
              <h4 className="text-xs uppercase tracking-wider text-white/60">
                Tips
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>• Use filters to focus on what matters today.</li>
                <li>• Keep tasks short with clear owners and due dates.</li>
                <li>• Review completed items at day end.</li>
              </ul>
            </div>
          </aside> */}
        </section>

        {/* Footer note */}
        <footer className="pt-2 pb-8 text-center text-xs text-white/40">
          Stay focused. Small wins add up.
        </footer>
      </main>
    </div>
  )
}

export default EmployeeDashboard;


