import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Plus, Edit2, Trash2, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

const EmployeesPage = () => {
  const API_URL = `${import.meta.env.VITE_API_URL}/employees`;
  const adminToken = localStorage.getItem("adminToken");
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const fetchEmployees = useCallback(async () => {
    try {
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      setEmployees(res.data.employees);
    } catch (err) {
      console.error(err);
    }
  }, [API_URL, adminToken]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let res;
    try {
      if (editId) {
        res = await axios.put(`${API_URL}/${editId}`, formData, {
          headers: { Authorization: `Bearer ${adminToken}` },
        });
      } else {
        res = await axios.post(API_URL, formData, {
          headers: { Authorization: `Bearer ${adminToken}` },
        });
      }
      setFormData({ username: "", email: "", password: "" });
      toast.success(res.data.message);
      setEditId(null);
      fetchEmployees();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (employee) => {
    setFormData({
      username: employee.username,
      email: employee.email,
      password: "",
    });
    setEditId(employee._id);
  };

  const handleDelete = async (id) => {
    const confirmed = confirm("Are you sure you want to delete this employee?");
    if (confirmed) {
      try {
        const res = await axios.delete(`${API_URL}/${id}`, {
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        toast.success(res.data.message);
        fetchEmployees();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredEmployees = employees
    .filter((emp) =>
      emp.username.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.username.localeCompare(b.username)
        : b.username.localeCompare(a.username)
    );

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-black p-6">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header with Back Button */}
        <header className="w-full px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 rounded-xl shadow-2xl border border-slate-700 backdrop-blur-lg">
          <h1 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-green-600 text-transparent bg-clip-text drop-shadow-lg">
            Manage Employees
          </h1>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform duration-200"
          >
            Back <ArrowLeft className="w-4 h-4" />
          </button>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Employee Form */}
          <div className="lg:col-span-1 bg-slate-900/80 rounded-2xl shadow-xl p-6 border border-slate-700 backdrop-blur-lg">
            <h2 className="text-xl font-bold bg-gradient-to-r from-emerald-300 to-green-500 bg-clip-text text-transparent flex items-center gap-2">
              {editId ? "Edit Employee" : "Add New Employee"}
              {!editId && <Plus className="w-5 h-5 text-emerald-400" />}
            </h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                className="w-full border border-slate-600 focus:ring-2 focus:ring-emerald-500 px-4 py-2 rounded-lg text-white bg-slate-800"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-slate-600 focus:ring-2 focus:ring-emerald-500 px-4 py-2 rounded-lg text-white bg-slate-800"
                required
              />
              <div className="relative w-full">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder={editId ? "Enter new password" : "Password"}
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-slate-600 focus:ring-2 focus:ring-emerald-500 px-4 py-2 pr-12 rounded-lg text-white bg-slate-800 transition-all"
                  required={!editId}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-400 focus:outline-none transition-colors duration-200 cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-2 rounded-lg transition font-semibold shadow-md hover:shadow-lg"
              >
                {editId ? "Update Employee" : "Add Employee"}
              </button>
            </form>
          </div>

          {/* Employee List */}
          <div className="lg:col-span-2 bg-slate-900/80 rounded-2xl shadow-xl p-6 border border-slate-700 backdrop-blur-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <h2 className="text-xl font-bold bg-gradient-to-r from-emerald-300 to-green-500 bg-clip-text text-transparent">
                Employee List
              </h2>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-slate-600 px-3 py-1 rounded-lg focus:ring-2 focus:ring-emerald-500 text-white bg-slate-800"
                />
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="border border-slate-600 px-3 py-1 rounded-lg focus:ring-2 focus:ring-emerald-500 text-white bg-slate-800"
                >
                  <option value="asc">Sort A-Z</option>
                  <option value="desc">Sort Z-A</option>
                </select>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {filteredEmployees.length === 0 ? (
                <p className="text-gray-400 italic text-center">
                  No employees found.
                </p>
              ) : (
                filteredEmployees.map((emp) => (
                  <div
                    key={emp._id}
                    className="flex items-center justify-between bg-slate-800 hover:bg-slate-700 transition p-4 rounded-lg border border-slate-600 shadow-sm"
                  >
                    <div>
                      <p className="font-semibold text-white">
                        {emp.username}
                      </p>
                      <p className="text-sm text-gray-400">{emp.email}</p>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleEdit(emp)}
                        className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                      >
                        <Edit2 className="w-4 h-4" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(emp._id)}
                        className="text-red-500 hover:text-red-400 flex items-center gap-1"
                      >
                        <Trash2 className="w-4 h-4" /> Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeesPage;
