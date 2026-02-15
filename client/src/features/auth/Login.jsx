import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      if (formData.email && formData.password) {
        localStorage.setItem('token', 'dummy-token');
        navigate('/dashboard');
      } else {
        setError('Please fill in all fields');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-8">
      {/* Instagram Logo */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-linear-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
          Login
        </h1>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-sm">
        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm text-center">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Email/Username field */}
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder=" email, or username"
            className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gray-400 focus:bg-white transition-all"
            required
          />

          {/* Password field */}
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gray-400 focus:bg-white transition-all pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Login button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        {/* OR Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-4 text-xs font-semibold text-gray-500">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Facebook Login */}
        <button className="w-full py-2 text-sm font-semibold text-blue-900 hover:text-blue-700 transition-colors">
          Log in with Facebook
        </button>

        {/* Forgot password */}
        <div className="text-center mt-4">
          <Link to="/forgot-password" className="text-xs text-blue-900 hover:text-blue-700">
            Forgot password?
          </Link>
        </div>
      </div>

      {/* Sign up link */}
      <div className="w-full max-w-sm mt-6 p-4 border border-gray-300 rounded-lg text-center">
        <p className="text-sm">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-blue-500 hover:text-blue-700">
            Sign up
          </Link>
        </p>
      </div>

      {/* Get the app */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500 mb-4">Get the app.</p>
        <div className="flex items-center justify-center space-x-2">
          <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-10" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-10" />
        </div>
      </div>
    </div>
  );
};

export default Login;