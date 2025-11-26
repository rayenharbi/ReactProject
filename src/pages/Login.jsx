import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      setError("Email and password are required.");
      return;
    }

    setError("");
    // Placeholder: replace with real auth flow
    navigate("/subjects");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 p-4">
      <div className="bg-white/90 backdrop-blur w-full max-w-md rounded-2xl shadow-xl p-8 border border-white/60">
        <div className="text-center">
          <p className="text-sm uppercase tracking-wide text-gray-800">
            Final Project Manager
          </p>
          <h1 className="text-3xl font-bold text-black mt-1">Login</h1>
          <p className="text-gray-500 mt-1">Access your dashboard</p>
        </div>

        <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-2 text-sm font-semibold text-gray-700">
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              autoComplete="email"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-semibold text-gray-700 relative">
            Password
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="********"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none pr-12"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-10 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </label>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between text-sm text-gray-600">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" className="accent-indigo-600" />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-indigo-600 font-semibold">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full text-white py-3 rounded-lg font-semibold transition shadow-md shadow-fuchsia-500/30
             bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 focus:ring-2
              focus:ring-fuchsia-300 focus:outline-none border border-transparent"
          >
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          Don't have an account?
          <Link to="/register" className="text-indigo-600 font-semibold ml-1">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
