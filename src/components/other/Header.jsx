import { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Header = ({data}) => {
  const { userData, setUserData } = useContext(AuthContext);
  const navigate = useNavigate();

  const logOutUser = () => {
    setUserData([]);
    localStorage.removeItem('adminUser');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('employeeUser');
    localStorage.removeItem('employeeToken');
    navigate('/');
  };
  return (
    <header className="w-full px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 rounded-xl shadow-lg border border-slate-700">
      {/* Left Side: Welcome Message */}
      <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-green-600 text-transparent bg-clip-text drop-shadow-lg">
        {data?.username ? `Hi! ${data.username}` : 'Hi! User'}
      </div>

      {/* Right Side: Navigation + Logout */}
      <div className="flex items-center gap-6 flex-wrap">
        {userData?.role === 'admin' && (
          <NavLink
            to="/admin/manage-employees"
            className={({ isActive }) =>
              `text-sm sm:text-base font-bold transition-all duration-200 bg-clip-text text-transparent bg-gradient-to-r ${isActive
                ? 'from-emerald-400 to-green-600 underline underline-offset-4'
                : 'from-emerald-300 to-green-500 hover:from-emerald-400 hover:to-green-600'
              }`
            }
          >
            Manage Employees
          </NavLink>
        )}

        <button
          onClick={logOutUser}
          className="bg-red-600 hover:bg-red-700 transition-all shadow-md text-white text-sm sm:text-base font-semibold px-5 py-2 rounded-full"
        >
          Log Out
        </button>
      </div>
    </header>
  );
};

export default Header;
