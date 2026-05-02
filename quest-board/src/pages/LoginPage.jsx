import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage({ onLogin }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    if (username.length < 3 || password.length < 3) {
      setError('Username and password must be at least 3 characters.');
      return;
    }

    // Basic LocalStorage DB simulation
    const usersDB = JSON.parse(localStorage.getItem('usersDB') || '{}');

    if (isRegistering) {
      if (usersDB[username]) {
        setError('Username already exists. Please login.');
      } else {
        usersDB[username] = password;
        localStorage.setItem('usersDB', JSON.stringify(usersDB));
        setSuccess('Account created successfully! You can now log in.');
        setIsRegistering(false);
        setPassword('');
      }
    } else {
      if (usersDB[username] && usersDB[username] === password) {
        onLogin(username);
        navigate('/');
      } else if (!usersDB[username]) {
         setError('User not found. Please create an account.');
      } else {
         setError('Invalid password.');
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-100px)] p-5">
      <div className="w-full max-w-md dark:bg-gray-900 bg-white border dark:border-gray-800 border-gray-200 rounded-2xl p-8 shadow-xl transition-colors duration-200">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold mb-2 bg-gradient-to-r from-brand to-yellow-400 bg-clip-text text-transparent">
            {isRegistering ? 'Create Account' : 'Welcome to XP Ops'}
          </h1>
          <p className="dark:text-gray-400 text-gray-500 text-sm">
            {isRegistering 
              ? 'Join the gamified task manager' 
              : 'Login to access your gamified dashboard'}
          </p>
        </div>
        
        {error && (
          <div className="bg-red-500/10 text-red-500 dark:text-red-400 p-3 rounded-lg mb-6 text-sm font-medium border border-red-500/20">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-500/10 text-green-600 dark:text-green-400 p-3 rounded-lg mb-6 text-sm font-medium border border-green-500/20">
            {success}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="username" className="text-sm font-semibold dark:text-gray-200 text-gray-700">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="p-3 border dark:border-gray-700 border-gray-300 rounded-lg dark:bg-gray-800 bg-gray-50 dark:text-white text-gray-900 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-semibold dark:text-gray-200 text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="p-3 border dark:border-gray-700 border-gray-300 rounded-lg dark:bg-gray-800 bg-gray-50 dark:text-white text-gray-900 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
            />
          </div>
          
          <button 
            type="submit" 
            className="mt-2 p-3.5 bg-gradient-to-r from-brand to-yellow-500 text-white rounded-lg font-bold shadow-lg shadow-brand/30 hover:-translate-y-0.5 hover:shadow-brand/40 active:translate-y-0 transition-all"
          >
            {isRegistering ? 'Register' : 'Deploy to Dashboard'}
          </button>
        </form>
        
        <div className="mt-8 pt-4 border-t dark:border-gray-800 border-gray-200 text-center text-sm">
          <p className="dark:text-gray-400 text-gray-500 mb-2">
            {isRegistering ? 'Already have an account?' : "Don't have an account?"}
          </p>
          <button 
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
              setSuccess('');
            }}
            className="text-brand font-bold hover:underline"
          >
            {isRegistering ? 'Login here' : 'Create a new user'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
