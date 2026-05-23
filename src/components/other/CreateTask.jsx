// import { useContext, useEffect, useState } from 'react';
// import { AuthContext } from '../../context/AuthProvider';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import axios from 'axios';

// const CreateTask = () => {
//   const { userData } = useContext(AuthContext);
//   const [taskTitle, setTaskTitle] = useState('');
//   const [taskDescription, setTaskDescription] = useState('');
//   const [taskDate, setTaskDate] = useState('');
//   const [assignedTo, setAssignedTo] = useState([]); // <-- changed to array
//   const [category, setCategory] = useState('');
//   const API_URL = import.meta.env.VITE_API_URL;
//   const adminToken = localStorage.getItem('adminToken');
//   const [employees, setEmployees] = useState([]);

//   const fetchEmployees = async () => {
//     try {
//       const res = await axios.get(`${API_URL}/employees`, {
//         headers: {
//           Authorization: `Bearer ${adminToken}`
//         }
//       });

//       const empList = res.data.employees.map((emp) => ({
//         id: emp._id,
//         username: emp.username,
//       }));
//       setEmployees(empList);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const submitHandler = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post(
//         `${API_URL}/task`,
//         {
//           title: taskTitle,
//           description: taskDescription,
//           date: taskDate,
//           category,
//           employeeIds: assignedTo.map((emp) => emp.id),
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${adminToken}`,
//           },
//         }
//       );
//       console.log(res)
//       toast.success(res.data.message);

//       // Reset form
//       setTaskTitle('');
//       setTaskDescription('');
//       setTaskDate('');
//       setAssignedTo([]);
//       setCategory('');
//     } catch (err) {
//       console.error(err);
//       toast.error('❌ Failed to create task');
//     }
//   };

//   const categories = ['Design', 'Development', 'QA', 'DevOps', 'Docs', 'Meeting', 'Presentation', 'Support'];

//   return (
//     <div className='p-5 bg-[#1c1c1c] mt-5 rounded text-white'>
//       <form onSubmit={submitHandler} className='flex flex-wrap w-full items-start justify-between'>
//         {/* Left Side */}
//         <div className='w-full md:w-1/2'>
//           <div className='mb-4'>
//             <label className='text-sm text-gray-300 mb-1 block font-semibold'>Task Title</label>
//             <input
//               value={taskTitle}
//               onChange={(e) => setTaskTitle(e.target.value)}
//               className='text-sm py-1 px-3 w-full rounded bg-transparent border border-gray-400 outline-none placeholder:text-gray-400 bg-[#2d3748] focus:ring-2 focus:ring-emerald-500'
//               type='text'
//               placeholder='e.g. Make a UI design'
//               required
//             />
//           </div>

//           <div className='mb-4'>
//             <label className='text-sm text-gray-300 mb-1 block font-semibold'>Date</label>
//             <input
//               value={taskDate}
//               onChange={(e) => setTaskDate(e.target.value)}
//               className='text-sm py-1 px-3 w-full rounded bg-[#2d3748] text-white border border-gray-400 outline-none focus:ring-2 focus:ring-emerald-500'
//               type='date'
//               required
//             />
//           </div>

//           {/* Assign To Dropdown */}
//           <div className='mb-4'>
//             <label className='text-sm text-gray-300 mb-1 block font-semibold'>Assign To</label>
//             <select
//               value=""
//               onChange={(e) => {
//                 const selectedId = e.target.value;
//                 const selectedEmployee = employees.find(emp => emp.id === selectedId);
//                 if (selectedEmployee && !assignedTo.find(emp => emp.id === selectedId)) {
//                   setAssignedTo([...assignedTo, selectedEmployee]);
//                 }
//               }}
//               className='text-sm py-1 px-3 w-full rounded bg-[#2d3748] text-white border border-gray-400 focus:ring-2 focus:ring-emerald-500'
//             >
//               <option value="">Select an employee</option>
//               {employees.map((emp) => (
//                 <option key={emp.id} value={emp.id}>
//                   {emp.username}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Display Selected Employees as Removable Tags */}
//           {assignedTo.length > 0 && (
//             <div className='mb-4 flex flex-wrap gap-2'>
//               {assignedTo.map((emp) => (
//                 <div
//                   key={emp.id}
//                   className='flex items-center gap-2 bg-emerald-600 text-white text-sm px-3 py-1 rounded-full'
//                 >
//                   {emp.username}
//                   <button
//                     type='button'
//                     onClick={() =>
//                       setAssignedTo(assignedTo.filter((e) => e.id !== emp.id))
//                     }
//                     className='ml-1 text-white hover:text-gray-200'
//                   >
//                     ❌
//                   </button>
//                 </div>
//               ))}
//             </div>
//           )}


//           <div className='mb-4'>
//             <label className='text-sm text-gray-300 mb-1 block font-semibold'>Category</label>
//             <select
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//               className='text-sm py-1 px-3 w-full rounded bg-[#2d3748] text-white border border-gray-400 focus:ring-2 focus:ring-emerald-500'
//               required
//             >
//               <option value="">Select Category</option>
//               {categories.map((cat, i) => (
//                 <option key={i} value={cat}>{cat}</option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className='w-full md:w-2/5 mt-4 md:mt-0'>
//           <label className='text-sm text-gray-300 mb-1 block font-semibold'>Description</label>
//           <textarea
//             value={taskDescription}
//             onChange={(e) => setTaskDescription(e.target.value)}
//             className='w-full h-40 text-sm py-2 px-3 rounded bg-transparent border border-gray-400 outline-none placeholder:text-gray-400'
//             placeholder='Write task details here...'
//             required
//           ></textarea>
//           <button
//             type='submit'
//             className='bg-emerald-500 hover:bg-emerald-600 py-2 px-6 mt-4 w-full rounded text-sm font-semibold'
//           >
//             ➕ Create Task
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default CreateTask;


import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const CreateTask = () => {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskDate, setTaskDate] = useState(new Date());
  const [assignedTo, setAssignedTo] = useState([]);
  const [category, setCategory] = useState('');
  const [employees, setEmployees] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL;
  const adminToken = localStorage.getItem('adminToken');

  const fetchEmployees = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/employees`, {
        headers: {
          Authorization: `Bearer ${adminToken}`
        }
      });
      const empList = res.data.employees.map((emp) => ({
        id: emp._id,
        username: emp.username,
      }));
      setEmployees(empList);
    } catch (err) {
      console.error(err);
    }
  }, [API_URL, adminToken]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${API_URL}/task`,
        {
          title: taskTitle,
          description: taskDescription,
          date: taskDate,
          category,
          employeeIds: assignedTo.map((emp) => emp.id),
        },
        {
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        }
      );

      toast.success(res.data.message);
      setTaskTitle('');
      setTaskDescription('');
      setTaskDate(new Date());
      setAssignedTo([]);
      setCategory('');
    } catch (err) {
      console.error(err);
      toast.error('❌ Failed to create task');
    }
  };

  const categories = ['Design', 'Development', 'QA', 'DevOps', 'Docs', 'Meeting', 'Presentation', 'Support','Others'];

  return (
    <div className='p-6 bg-slate-900 mt-5 rounded-lg text-white shadow-lg border border-slate-800'>
      <form onSubmit={submitHandler} className='flex flex-wrap w-full items-start justify-between gap-6'>

        {/* Left Side */}
        <div className='w-full md:w-1/2'>

          <div className='mb-4'>
            <label className='text-sm text-gray-300 font-medium block mb-1'>Task Title</label>
            <input
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className='text-sm py-2 px-3 w-full rounded bg-slate-800 text-white border border-slate-600 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-emerald-500'
              type='text'
              placeholder='e.g. Make a UI design'
              required
            />
          </div>

          <div className='mb-4'>
            <label className='text-sm text-gray-300 font-medium block mb-1'>Date</label>
            <DatePicker
              selected={taskDate}
              onChange={(date) => setTaskDate(date)}
              className="text-sm py-2 px-3 w-full rounded bg-slate-800 text-white border border-slate-600 focus:ring-2 focus:ring-emerald-500"
              dateFormat="dd/MM/yyyy"
              placeholderText="Select a date"
            />
          </div>

          <div className='mb-4'>
            <label className='text-sm text-gray-300 font-medium block mb-1'>Assign To</label>
            <select
              value=""
              onChange={(e) => {
                const selectedId = e.target.value;

                if (selectedId === "all") {
                  setAssignedTo(employees); // Select all employees
                } else {
                  const selectedEmployee = employees.find(emp => emp.id === selectedId);
                  if (selectedEmployee && !assignedTo.find(emp => emp.id === selectedId)) {
                    setAssignedTo([...assignedTo, selectedEmployee]);
                  }
                }
              }}
              className='text-sm py-2 px-3 w-full rounded bg-slate-800 text-white border border-slate-600 focus:ring-2 focus:ring-emerald-500'
            >
              <option value="">Select an employee</option>
              <option value="all">All Employees</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.username}
                </option>
              ))}
            </select>
          </div>

          {assignedTo.length > 0 && (
            <div className='mb-4 flex flex-wrap gap-2'>
              {assignedTo.map((emp) => (
                <div
                  key={emp.id}
                  className='flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-green-600 text-white text-sm px-3 py-1 rounded-full shadow'
                >
                  {emp.username}
                  <button
                    type='button'
                    onClick={() => setAssignedTo(assignedTo.filter((e) => e.id !== emp.id))}
                    className='ml-1 hover:text-slate-100'
                  >
                    ❌
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className='mb-4'>
            <label className='text-sm text-gray-300 font-medium block mb-1'>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className='text-sm py-2 px-3 w-full rounded bg-slate-800 text-white border border-slate-600 focus:ring-2 focus:ring-emerald-500'
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat, i) => (
                <option key={i} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Right Side */}
        <div className='w-full md:w-2/5'>
          <label className='text-sm text-gray-300 font-medium block mb-1'>Description</label>
          <textarea
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            className='w-full h-40 text-sm py-2 px-3 rounded bg-slate-800 text-white border border-slate-600 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-emerald-500'
            placeholder='Write task details here...'
            required
          ></textarea>
          <button
            type='submit'
            className='bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 py-2 px-6 mt-4 w-full rounded text-sm font-bold text-white shadow-md transition-all'
          >
            ➕ Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
