import { useState } from "react";
import {useNavigate} from "react-router";
import { login } from "../services/authService.ts";
import { eventBus } from "../lib/eventBus.ts";

const Login = () => {
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const userLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await login(
        (e.target as any).email.value,
        (e.target as any).password.value
      );
      navigate("/");
      eventBus.emit("login:success");
    } catch (error) {
      setError("Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Login</h2>
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}
        <form onSubmit={userLogin}>
          <div className="mb-4">
            <label className="block text-slate-700 mb-2" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-4">
            <label className="block text-slate-700 mb-2" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;