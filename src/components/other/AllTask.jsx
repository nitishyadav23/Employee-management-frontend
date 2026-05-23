import { useCallback, useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import axios from 'axios';

const AllTask = () => {
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employeeSummary, setEmployeeSummary] = useState([]);

  const adminToken = localStorage.getItem('adminToken');

  const handleSelect = (emp) => {
    if (selectedEmployee && selectedEmployee._id === emp._id) {
      setSelectedEmployee(null);
    } else {
      setSelectedEmployee(emp);
    }
  };

  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/task`, {
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });
      const tasks = res.data.taskList;

      const empSummaryMap = {};

      tasks.forEach((task) => {
        task.assignedTo.forEach((assign) => {
          const emp = assign.employee;
          const empId = emp._id;
          const empName = emp.username;

          if (!empSummaryMap[empId]) {
            empSummaryMap[empId] = {
              _id: empId,
              firstName: empName,
              taskCounts: {
                newTask: 0,
                active: 0,
                completed: 0,
                failed: 0,
              },
            };
          }

          if (!assign.accepted && !assign.rejected && !assign.completed) {
            empSummaryMap[empId].taskCounts.newTask += 1;
          } else if (assign.accepted && !assign.completed) {
            empSummaryMap[empId].taskCounts.active += 1;
          } else if (assign.completed) {
            empSummaryMap[empId].taskCounts.completed += 1;
          } else if (assign.rejected) {
            empSummaryMap[empId].taskCounts.failed += 1;
          }
        });
      });

      const empSummaryArray = Object.values(empSummaryMap);
      setEmployeeSummary(empSummaryArray);
    } catch (err) {
      console.error(err);
    }
  }, [adminToken]);


  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="bg-[#111827] p-6 rounded-xl mt-6 shadow-xl text-white">
      <h2 className="text-2xl font-semibold text-emerald-400 mb-6">
        All Employee Task Summary
      </h2>

      {/* Header Row */}
      <div className="hidden md:grid grid-cols-5 gap-4 bg-emerald-600 py-2 px-4 rounded text-white text-sm font-medium mb-3">
        <div>Employee</div>
        <div>New</div>
        <div>Active</div>
        <div>Completed</div>
        <div>Failed</div>
      </div>

      {/* Employee Cards */}
      <div className="space-y-4">
        {employeeSummary.map((emp, idx) => (
          <div
            key={idx}
            onClick={() => handleSelect(emp)}
            className={`cursor-pointer bg-[#1f2937] border ${selectedEmployee?._id === emp._id
                ? 'border-yellow-500'
                : 'border-emerald-500'
              } rounded-lg p-4 flex flex-col md:grid md:grid-cols-5 gap-4 hover:border-yellow-500 transition-all`}
          >
            <div className="text-sm md:text-base font-semibold text-gray-200">
              <span className="md:hidden text-emerald-400">Employee: </span>
              {emp.firstName}
            </div>

            <div className="text-sm md:text-base text-white">
              <span className="md:hidden text-blue-400 font-medium">New: </span>
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                {emp.taskCounts.newTask}
              </span>
            </div>

            <div className="text-sm md:text-base text-white">
              <span className="md:hidden text-yellow-400 font-medium">Active: </span>
              <span className="bg-yellow-500 px-3 py-1 rounded-full text-sm font-medium">
                {emp.taskCounts.active}
              </span>
            </div>

            <div className="text-sm md:text-base text-white">
              <span className="md:hidden text-green-400 font-medium">Completed: </span>
              <span className="bg-green-500 px-3 py-1 rounded-full text-sm font-medium">
                {emp.taskCounts.completed}
              </span>
            </div>

            <div className="text-sm md:text-base text-white">
              <span className="md:hidden text-red-400 font-medium">Failed: </span>
              <span className="bg-red-500 px-3 py-1 rounded-full text-sm font-medium">
                {emp.taskCounts.failed}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      {selectedEmployee && (
        <div className="mt-10 bg-[#1f2937] p-6 rounded-xl shadow-inner">
          <h3 className="text-xl font-semibold text-center text-yellow-400 mb-4">
            {selectedEmployee.firstName}'s Task Status
          </h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={[
                {
                  status: 'New',
                  count: selectedEmployee.taskCounts.newTask,
                },
                {
                  status: 'Active',
                  count: selectedEmployee.taskCounts.active,
                },
                {
                  status: 'Completed',
                  count: selectedEmployee.taskCounts.completed,
                },
                {
                  status: 'Failed',
                  count: selectedEmployee.taskCounts.failed,
                },
              ]}
              margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
            >
              <XAxis dataKey="status" stroke="#ffffff" />
              <YAxis stroke="#ffffff" />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#34D399" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default AllTask;
