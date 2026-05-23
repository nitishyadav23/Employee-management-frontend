
// import React from 'react'
// import Header from '../other/Header'
// import TaskListNumbers from '../other/TaskListNumbers'
// import TaskList from '../TaskList/TaskList'

// const EmployeeDashboard = (props) => {

//   return (
//     <div className='p-10 bg-[#1C1C1C] h-screen'>
//         <h1 className='text-2xl font-semibold text-white'>Employee Dashboard</h1>
//         <Header changeUser={props.changeUser} data={props.data}/>
//         <TaskListNumbers data={props.data} />
//         <TaskList data={props.data} />
//     </div>
//   )
// }

// export default EmployeeDashboard

import React from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({ changeUser, data }) => {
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
              onClick={() => changeUser?.(null)}
              className="rounded-xl px-3 sm:px-4 py-2 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
            >
              Switch Account
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="relative mx-auto max-w-7xl px-6 py-8 space-y-8">
        {/* Profile / header section as a hero card */}
        <section className="rounded-2xl border border-white/10 bg-white/5 shadow-xl ring-1 ring-black/5 overflow-hidden">
          <div className="p-4 sm:p-6">
            <Header changeUser={changeUser} data={data} />
          </div>
        </section>

        {/* Overview metrics */}
        <section>
          <div className="mb-3 text-xs font-medium uppercase tracking-wider text-white/60">
            Overview
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 shadow-xl">
            <TaskListNumbers data={data} />
          </div>
        </section>

        {/* Main grid: tasks + side panel */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tasks card */}
          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 shadow-xl">
            <div className="p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-medium tracking-tight">Your Tasks</h2>
                <div className="flex gap-2">
                  <button className="rounded-xl px-3 py-2 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                    + New Task
                  </button>
                  <button className="rounded-xl px-3 py-2 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                    Filter
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-white/5 bg-black/10">
                <TaskList data={data} />
              </div>
            </div>
          </div>

          {/* Side panel: helpful info / shortcuts */}
          <aside className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 shadow-xl">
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
          </aside>
        </section>

        {/* Footer note */}
        <footer className="pt-2 pb-8 text-center text-xs text-white/40">
          Stay focused. Small wins add up.
        </footer>
      </main>
    </div>
  )
}

export default EmployeeDashboard

