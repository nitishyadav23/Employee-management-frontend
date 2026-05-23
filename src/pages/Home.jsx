import React from 'react';
import { LogIn } from 'lucide-react';
import Footer from './Footer';
import homeImage from '../assets/homeImage.png'
import { Link, useNavigate } from 'react-router-dom';


const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-[#1e293b] shadow-lg">
        <h1 className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-green-400 to-blue-500 text-transparent bg-clip-text">
          Employee Manager
        </h1>
        <Link to={'/login/admin'} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 px-5 py-2 rounded-lg text-white font-medium transition-all duration-300 shadow-md">
          <LogIn size={18} />
          Login
        </Link>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:flex-row items-center justify-between px-10 py-16 gap-12">
        {/* Left - Hero Text */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
            Welcome to the Future<br /> of Workforce Management
          </h2>
          <p className="text-gray-300 mb-6 text-lg leading-relaxed">
            Powerful tools to manage your employees efficiently.
          </p>
          <button onClick={()=>navigate('/login/admin')} className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-lg px-8 py-3 rounded-full shadow-lg transition-transform hover:scale-105">
            Get Started
          </button>
        </div>

        {/* Right - 3D Illustration */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={homeImage}
            alt="3D Illustration"
            className="w-[90%] max-w-md rounded-xl shadow-2xl hover:scale-105 transition-transform duration-500"
          />
        </div>
      </main>
      {/* Features Section */}
<section className="bg-[#0f172a] py-16 px-6 md:px-20 text-white">
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
    Why Choose Employee Manager?
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
    <div className="bg-[#1e293b] rounded-xl p-6 shadow-lg hover:scale-105 transition-transform">
      <div className="text-green-400 text-3xl mb-4">
        📊
      </div>
      <h3 className="text-xl font-semibold mb-2">Real-time Analytics</h3>
      <p className="text-gray-400">
        Monitor employee performance, attendance, and more with interactive dashboards.
      </p>
    </div>

    <div className="bg-[#1e293b] rounded-xl p-6 shadow-lg hover:scale-105 transition-transform">
      <div className="text-blue-400 text-3xl mb-4">
        🧩
      </div>
      <h3 className="text-xl font-semibold mb-2">Easy Integration</h3>
      <p className="text-gray-400">
        Seamlessly integrates with your existing tools like payroll, calendars, and more.
      </p>
    </div>

    <div className="bg-[#1e293b] rounded-xl p-6 shadow-lg hover:scale-105 transition-transform">
      <div className="text-pink-400 text-3xl mb-4">
        🔒
      </div>
      <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
      <p className="text-gray-400">
        Built with enterprise-grade security features to keep your data safe and private.
      </p>
    </div>
  </div>
</section>

      <Footer />
    </div>
  );
};

export default HomePage;
