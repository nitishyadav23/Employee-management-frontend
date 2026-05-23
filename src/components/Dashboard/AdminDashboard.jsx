import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'
import EmployeeTaskCharts from "./EmployeeTaskCharts";


const AdminDashboard = (props) => {
    return (
        <div className='h-screen w-full p-7'>
            
            <h1 className='text-2xl font-semibold text-white'>Admin Dashboard</h1>
            <Header changeUser={props.changeUser} />
            <CreateTask />
            <AllTask />
            <EmployeeTaskCharts />
        </div>
    )
}

export default AdminDashboard