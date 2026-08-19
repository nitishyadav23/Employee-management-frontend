import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const EmployeeLogin = () => {
  const { setUserData } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('❌ Please fill in all required fields.');
      return;
    }

    try {
      let res;
      const url = `${import.meta.env.VITE_API_URL}/employees/login`;
      const payload = { email, password };

      res = await axios.post(url, payload);
      const { user, token } = res.data;

      // Save token to localStorage
      localStorage.setItem('employeeToken', token);
      localStorage.setItem('employeeUser', JSON.stringify(user));

      // Update context
      setUserData(user);
      toast.success(res.data.message);
      navigate('/dashboard/employee');

    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || '❌ Something went wrong.');
    }
  };


  return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden p-4">
      {/* Dark Base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]"></div>
    
      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 animate-gradient"></div>
    
      {/* Moving Glowing Blobs */}
      <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-purple-500 rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] bg-cyan-500 rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob animation-delay-2000"></div>
    
      {/* Optional Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
    
      {/* Form Container */}
      <div className="relative w-full max-w-md bg-white/80 backdrop-blur-lg border border-white/40 rounded-2xl shadow-2xl px-8 py-10">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-emerald-700">Employee Management System</h1>
          <p className="text-gray-600 mt-2 text-sm">Please log in to continue</p>
        </div>
    
        {/* Form */}
        <form onSubmit={submitHandler} className="flex flex-col gap-4">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter your email"
            className="w-full px-5 py-3 border border-emerald-400 rounded-full bg-white text-gray-800 text-sm"
          />
          <div className="relative w-full">
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter password"
              className="w-full px-5 py-3 pr-12 border border-emerald-400 rounded-full bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-emerald-600 focus:outline-none transition-colors duration-200 cursor-pointer"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 text-white rounded-full hover:bg-emerald-700"
          >
            Login
          </button>
        </form>
    
        <div className="flex items-center">
          <button
            onClick={() => navigate('/login/admin')}
            className="mt-4 mx-auto text-center text-sm text-emerald-700 hover:underline"
          >
            Login as Admin
          </button>
        </div>
      </div>
    
      {/* Animation Styles */}
      <style jsx>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes blobMove {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradientShift 15s ease infinite;
        }
        .animate-blob {
          animation: blobMove 20s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>

  );
};

export default EmployeeLogin;
