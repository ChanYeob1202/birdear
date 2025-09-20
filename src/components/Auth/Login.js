import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Link, useNavigate }  from 'react-router-dom'
import { LuBird } from 'react-icons/lu';

export default function Login(){
    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ error, setError ] = useState(null);
    const [ loading, setLoading ] = useState(false);
    const [ googleLoading, setGoogleLoading ] = useState(false);
    const [ fieldErrors, setFieldErrors ] = useState({});
    const { logIn, logInWithGoogle } = useAuth();
    const navigate = useNavigate();

    const getErrorMessage = (errorCode) => {
        switch (errorCode) {
            case 'auth/user-not-found':
                return 'No account found with this email address.';
            case 'auth/wrong-password':
                return 'Incorrect password.';
            case 'auth/invalid-email':
                return 'Invalid email address.';
            case 'auth/user-disabled':
                return 'This account has been disabled.';
            case 'auth/too-many-requests':
                return 'Too many failed attempts. Please try again later.';
            case 'auth/network-request-failed':
                return 'Network error. Please check your connection.';
            case 'auth/invalid-credential':
                return 'Invalid email or password.';
            default:
                return 'An error occurred. Please try again.';
        }
    };

    const validateForm = () => {
        const errors = {};

        if(!email){
            errors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)){
            errors.email = "Please enter a valid email address"
        }

        if(!password){
            errors.password = "Password is required";
        } else if (password.length < 6){
            errors.password = "Password must be at least 6 characters"
        }

        setFieldErrors(errors);  // Updates the fieldErrors state with any validation errors found
        return Object.keys(errors).length === 0;  // Returns true if no errors (empty object), false if there are errors

    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // Clear field-specific errors when user starts typing
        if (fieldErrors[name]) {
            setFieldErrors(prev => ({ ...prev, [name]: '' }));
        }
        
        // Clear general error when user starts typing
        if (error) {
            setError(null);
        }

        switch(name){
            case "email" : 
                setEmail(value);
                break;
            case "password" :
                setPassword(value);
                break;
            default:
                break;
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        try{
            setError("");
            setLoading(true);
            await logIn(email, password);
            console.log(`input submitted email: ${ email }, password: ${ password }`);
            navigate("/dashboard");
        } catch (error){
            console.error('Login error:', error);
            setError(getErrorMessage(error.code));
        }
        setLoading(false);
    }

    const handleGoogleSignIn = async () => {
        try {
            setError("");
            setGoogleLoading(true);
            const result = await logInWithGoogle();
            console.log('Google sign-in successful:', result.user);
            navigate("/dashboard");
        } catch (error) {
            console.error('Google sign-in error:', error);
            setError(getErrorMessage(error.code));
        }
        setGoogleLoading(false);
    }

    return(
        <div className = "bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-200 min-h-screen flex items-center justify-center p-4">
            <div className ="w-full max-w-md">
                {/* Header Section */}
                <div className = "text-center mb-8">
                    <div className = "flex items-center justify-center gap-3 mb-6">
                        <div className = "bg-white/20 backdrop-blur-sm rounded-full p-3">
                            <LuBird className = "text-3xl sm:text-4xl text-white"/>
                        </div>
                        <h1 className ="text-3xl font-bold text-white ">BirdEar
                        </h1>
                    </div>
                    <div className = "text-white">
                        <h2 className = "text-2xl sm:text-4xl font-bold mb-3 drop-shadow-md">Welcome Back</h2>
                        <p className = "opacity-90">
                            Sign in to monitor your reviews and grow your business
                        </p>
                    </div>
                </div>

                {/* Form Section */}
                <div className = "bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-6 border border-white/20">
                    <form 
                        onSubmit = { handleSubmit } 
                        className='space-y-6'
                        >
                    {error && (
                            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
                                <div className = "flex">
                                    <div className = "ml-3">
                                        <p className="text-red-700">{error}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div className = "space-y-2">
                            <label className = "block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>
                            <input
                                type = "email"
                                name = "email"
                                value = {email}
                                onChange = {handleChange}
                                placeholder = "business@example.com"
                                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white ${
                                    fieldErrors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'
                                }`}
                                aria-invalid={fieldErrors.email ? 'true' : 'false'}
                                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                            />
                            {fieldErrors.email && (
                                <p id="email-error" className="text-red-600 text-sm mt-1">
                                    {fieldErrors.email}
                                </p>
                            )}
                        </div>
                        <div className = "space-y-2">
                            <label className = "block text-sm font-semibold text-gray-700">
                                Password
                            </label>
                            <input
                                type = "password"
                                name = "password"
                                value = {password}
                                onChange = {handleChange}
                                placeholder = "Enter your password"
                                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white ${
                                    fieldErrors.password ? 'border-red-300 bg-red-50' : 'border-gray-200'
                                }`}
                                aria-invalid={fieldErrors.password ? 'true' : 'false'}
                                aria-describedby={fieldErrors.password ? 'password-error' : undefined}
                            />
                            {fieldErrors.password && (
                                <p id="password-error" className="text-red-600 text-sm mt-1">
                                    {fieldErrors.password}
                                </p>
                            )}
                        </div>

                        <div className = "flex items-center justify-between">
                            <label className = "flex items-center">
                                <input 
                                    type='checkbox'
                                    className = 'rounded border-gray-300 text-indigo-600 focus:ring-indigo-500'
                                />
                                <span className = "ml-2 text-sm text-gray-600">Remember me</span>
                            </label>
                            <a href='#' className='text-sm text-indigo-600 hover:text-indigo-500 font-medium transition-colors'>
                                Forgot password?
                            </a>
                        </div>
                        
                        <button 
                            type="submit" 
                            disabled={loading || googleLoading}
                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                        >
                            {loading ? (
                                <div className="flex items-center justify-center">
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                    Signing In...
                                </div>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>

                    {/* divider */}
                    <div className = "relative my-6">
                        <div className='absolute inset-0 flex items-center'>
                            <div className = "w-full border-t border-gray-300"></div>
                        </div>
                        <div className = "relative flex justify-center text-sm">
                            <span className = "px-4 bg-white text-gray-500 font-medium">or</span>
                        </div>
                    </div>
                    
                    {/* Google sign in */}
                    <div className ="py-3">
                        <button 
                            type="button"
                            onClick={handleGoogleSignIn}
                            disabled={loading || googleLoading}
                            className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-700 font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
                        >
                            {googleLoading ? (
                                <div className="flex items-center justify-center">
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600 mr-2"></div>
                                    Signing in with Google...
                                </div>
                            ) : (
                                <>
                                    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                    </svg>
                                    Continue with Google
                                </>
                            )}
                        </button>
                    </div>

                    {/* Sign up link */}
                    <div className="text-center mt-4">
                        <p className="text-gray-600">
                            Don't have an account?{' '}
                            <Link 
                                to="/signup" 
                                className="text-indigo-600 hover:text-indigo-500 font-semibold transition-colors"
                            >
                                Sign up here
                            </Link>
                        </p>
                    </div>

                    {/* TODO [ ] = implement 비밀번호 재설정 */}
 
                </div>
            </div>
        </div>
    )
}