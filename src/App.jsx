// import React, { useContext, useEffect, useState } from 'react'
// import Login from './components/Auth/Login'
// import EmployeeDashboard from './components/Dashboard/Employeedashboard'
// import AdminDashboard from './components/Dashboard/AdminDashboard'
// import { AuthContext } from './context/AuthProvider'


// const App = () => {

//   const [user, setUser] = useState(null)
//   const [loggedInUserData, setLoggedInUserData] = useState(null)
//   const [userData,SetUserData] = useContext(AuthContext)

//   useEffect(()=>{
//     const loggedInUser = localStorage.getItem('loggedInUser')
    
//     if(loggedInUser){
//       const userData = JSON.parse(loggedInUser)
//       setUser(userData.role)
//       setLoggedInUserData(userData.data)
//     }

//   },[])

// const handleLogin = (email, password) => {
//   if (email === 'admin@me.com' && password === '123') {
//     setUser('admin');
//     localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }));
//     return true;
//   } else if (userData) {
//     const employee = userData.find(
//       (e) => e.email === email && e.password === password
//     );
//     if (employee) {
//       setUser('employee');
//       setLoggedInUserData(employee);
//       localStorage.setItem(
//         'loggedInUser',
//         JSON.stringify({ role: 'employee', data: employee })
//       );
//       return true;
//     }
//   }

//   return false; // important: let Login.jsx handle the toast
// };




//   return (
//     <>
//       {!user ? <Login handleLogin={handleLogin} /> : ''}
//       {user == 'admin' ? <AdminDashboard changeUser={setUser} /> : (user == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : null) }
//       {/* {<Footer />} */}
//     </>
//   )
// }

// export default App


import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import EmployeeLogin from './pages/Login/EmployeeLogin'
import AdminLogin from './pages/Login/AdminLogin'
import Home from './pages/Home'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify'
import EmployeeDashboard from './pages/Dashboard/EmployeeDashboard'
import AdminDashboard from './pages/Dashboard/AdminDashboard'
import EmployeesPage from './pages/EmployeesPage';
import Notifications from './pages/Notifications';
import ProtectedRoute from './components/ProtectedRoute';


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login/employee' element={<EmployeeLogin />} />
        <Route path='/login/admin' element={<AdminLogin />} />
        <Route
          path='/dashboard/employee'
          element={
            <ProtectedRoute role='employee'>
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path='/dashboard/admin'
          element={
            <ProtectedRoute role='admin'>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path='/admin/manage-employees'
          element={
            <ProtectedRoute role='admin'>
              <EmployeesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path='/employee/notifications'
          element={
            <ProtectedRoute role='employee'>
              <Notifications />
            </ProtectedRoute>
          }
        />
      </Routes>
      <ToastContainer position='top-right' autoClose='1000' theme='colored'/>
    </Router>
  )
}

export default App
