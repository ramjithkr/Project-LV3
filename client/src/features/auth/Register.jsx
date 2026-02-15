import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    // Here you would typically send data to your backend
    console.log('Registration data:', {
      username: formData.username,
      email: formData.email,
      password: formData.password
    });

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigate('/login');
    }, 1000);
  };

  // Check if passwords match
  const passwordsMatch = formData.password && formData.confirmPassword && 
    formData.password === formData.confirmPassword;
  
  const passwordsMismatch = formData.confirmPassword && 
    formData.password !== formData.confirmPassword;

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Join us today</p>
        
        {error && (
          <div style={styles.error}>
            <XCircle size={18} style={{ marginRight: '8px' }} />
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Username Field */}
          <div style={styles.inputGroup}>
            <div style={styles.inputWrapper}>
              <User size={18} style={styles.inputIcon} />
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
          </div>
          
          {/* Email Field */}
          <div style={styles.inputGroup}>
            <div style={styles.inputWrapper}>
              <Mail size={18} style={styles.inputIcon} />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
          </div>
          
          {/* Password Field */}
          <div style={styles.inputGroup}>
            <div style={styles.inputWrapper}>
              <Lock size={18} style={styles.inputIcon} />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                style={styles.input}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          
          {/* Confirm Password Field */}
          <div style={styles.inputGroup}>
            <div style={{
              ...styles.inputWrapper,
              borderColor: passwordsMatch ? '#4caf50' : passwordsMismatch ? '#f44336' : '#ddd'
            }}>
              <Lock size={18} style={styles.inputIcon} />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                style={styles.input}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={styles.eyeButton}
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            
            {/* Password match indicator */}
            {formData.confirmPassword && (
              <div style={styles.matchIndicator}>
                {passwordsMatch ? (
                  <>
                    <CheckCircle size={14} color="#4caf50" />
                    <span style={{ ...styles.matchText, color: '#4caf50' }}>Passwords match</span>
                  </>
                ) : passwordsMismatch ? (
                  <>
                    <XCircle size={14} color="#f44336" />
                    <span style={{ ...styles.matchText, color: '#f44336' }}>Passwords do not match</span>
                  </>
                ) : null}
              </div>
            )}
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            style={loading ? {...styles.button, ...styles.buttonDisabled} : styles.button}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        
        <div style={styles.loginContainer}>
          <p style={styles.loginText}>
            Already have an account?{' '}
            <Link to="/login" style={styles.loginLink}>
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fafafa',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '16px'
  },
  formContainer: {
    backgroundColor: 'white',
    padding: 'clamp(20px, 5vw, 40px)',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    width: '100%',
    maxWidth: '400px',
    border: '1px solid #eee'
  },
  title: {
    textAlign: 'center',
    marginBottom: '8px',
    color: '#1a1a1a',
    fontSize: 'clamp(1.5rem, 5vw, 2rem)',
    fontWeight: '600',
    letterSpacing: '-0.5px'
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: '24px',
    color: '#666',
    fontSize: 'clamp(0.875rem, 3vw, 1rem)'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    border: '1px solid #ddd',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    backgroundColor: '#fafafa',
    ':focus-within': {
      borderColor: '#007bff',
      backgroundColor: 'white'
    }
  },
  inputIcon: {
    position: 'absolute',
    left: '12px',
    color: '#999'
  },
  input: {
    width: '100%',
    padding: '12px 12px 12px 40px',
    fontSize: 'clamp(0.875rem, 3vw, 1rem)',
    border: 'none',
    borderRadius: '8px',
    outline: 'none',
    backgroundColor: 'transparent',
    fontFamily: 'inherit'
  },
  eyeButton: {
    position: 'absolute',
    right: '12px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#666',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4px',
    ':hover': {
      color: '#333'
    }
  },
  matchIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    marginTop: '4px',
    paddingLeft: '4px'
  },
  matchText: {
    fontSize: '0.75rem',
    fontWeight: '500'
  },
  button: {
    padding: 'clamp(10px, 3vw, 12px)',
    fontSize: 'clamp(0.875rem, 3vw, 1rem)',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    marginTop: '8px',
    fontWeight: '600',
    transition: 'background-color 0.2s',
    ':hover': {
      backgroundColor: '#0056b3'
    }
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    cursor: 'not-allowed',
    ':hover': {
      backgroundColor: '#ccc'
    }
  },
  error: {
    backgroundColor: '#ffebee',
    color: '#c62828',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '0.9rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid #ffcdd2'
  },
  loginContainer: {
    marginTop: '24px',
    textAlign: 'center',
    padding: '16px 0 0',
    borderTop: '1px solid #eee'
  },
  loginText: {
    color: '#666',
    fontSize: '0.9rem'
  },
  loginLink: {
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: '600',
    ':hover': {
      textDecoration: 'underline'
    }
  }
};

export default Register;