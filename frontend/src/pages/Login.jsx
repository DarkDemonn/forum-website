import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await API.post('/auth/login', { email, password });
      // store token and user info
      if (res?.data?.token) {
        localStorage.setItem('token', res.data.token);
        if (res?.data?.user) localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/');
      }
    } catch (error) {
      setError(error?.response?.data?.error || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="bg-secondary p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-accent">Welcome back</h2>
        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg bg-dark/60 border border-gray-700 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full p-3 rounded-lg bg-dark/60 border border-gray-700 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-accent to-primary text-dark p-3 rounded-lg font-medium hover:opacity-95 transition disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p className="mt-6 text-center text-gray-400">
          Don't have an account yet?{' '}
          <Link to="/register" className="text-accent hover:underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
