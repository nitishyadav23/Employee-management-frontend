import Header from '../../components/other/Header'
import CreateTask from '../../components/other/CreateTask'
import AllTask from '../../components/other/AllTask'
import EmployeeTaskCharts from "../../components/Tasks/EmployeeTaskCharts";

const AdminDashboard = () => {
  const adminData = localStorage.getItem('adminUser');
  const parsedAdmin = JSON.parse(adminData);
  return (
    <div className='h-screen w-full p-7'>

      <h1 className='text-2xl text-center pb-5 font-semibold text-white'>Admin Dashboard</h1>
      <Header data={parsedAdmin} />
      <CreateTask />
      <AllTask />
      <EmployeeTaskCharts />
    </div>
  )
}

export default AdminDashboard
