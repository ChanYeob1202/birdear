import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { LuBird } from 'react-icons/lu';

export default function Signup() {
    const { signUp, logInWithGoogle } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check if passwords match
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        // Check if password meets minimum requirements
        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        // Check if email is provided
        if (!email) {
            setError("Email is required");
            return;
        }

        try {
            setError(null);
            setLoading(true);
            
            // Call Firebase signUp function
            await signUp(email, password);

            // If successful, redirect to login
            console.log("Account created successfully");
            navigate("/login");

        } catch (error) {
            // Handle Firebase Auth Errors
            switch (error.code) {
                case 'auth/email-already-in-use':
                    setError('Email is already registered');
                    break;
                case 'auth/invalid-email':
                    setError('Invalid email address');
                    break;
                case 'auth/weak-password':
                    setError('Password is too weak');
                    break;
                default:
                    setError('Failed to create account. Please try again.');
            }
            console.error('Signup error:', error);
        } finally {
            setLoading(false);
        }
    }

    const handleGoogleSignIn = async () => {
        try {
            setError(null);
            setGoogleLoading(true);
            await logInWithGoogle();
            navigate("/dashboard");
        } catch (error) {
            setError('Failed to sign up with Google');
            console.error('Google signup error:', error);
        } finally {
            setGoogleLoading(false);
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;

        switch(name) {
            case "email":
                setEmail(value);
                break;
            case "password":
                setPassword(value);
                break;
            case "confirmPassword":
                setConfirmPassword(value);
                break;
            default:
                break;
        }
    }

    return (
        <div className="bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-200 min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Header Section */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                            <LuBird className="text-3xl sm:text-4xl text-white"/>
                        </div>
                        <h1 className="text-3xl font-bold text-white">
                            BirdEar
                        </h1>
                    </div>
                    <div className="text-white">
                        <h2 className="text-2xl sm:text-4xl font-bold mb-3 drop-shadow-md">Get Started</h2>
                        <p className="opacity-90">
                            Create your account and start monitoring reviews in minutes
                        </p>
                    </div>
                </div>

                {/* Form Section */}
                <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-6 border border-white/20">
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >
                        {/* Error handling */}
                        {error && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            {/* email input */}
                            <label className="block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>
                            <input 
                                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white" 
                                type="email"
                                name="email"
                                value={email}
                                placeholder="business@example.com"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            {/* password input */}
                            <label className="block text-sm font-semibold text-gray-700">
                                Enter your password
                            </label>
                            <input
                                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"  
                                type="password"
                                name="password"
                                value={password}
                                placeholder="Enter your password"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            {/* password input again */}
                            <label className="block text-sm font-semibold text-gray-700">
                                Re-enter your password
                            </label>
                            <input
                                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white" 
                                type="password"
                                name="confirmPassword"
                                value={confirmPassword}
                                placeholder="Re-enter your password"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                        >
                            {loading ? (
                                <div className="flex items-center justify-center">
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                    Creating Account...
                                </div>
                            ) : (
                                'Create Account'
                            )}
                        </button>

                        <div className="text-center mt-4">
                            {/* already have an account? */}
                            <p className="text-gray-600">
                                Already have an account?{" "}
                                <Link 
                                    to="/login"
                                    className="text-indigo-600 hover:text-indigo-500 font-semibold transition-colors"
                                >
                                    Sign In Here
                                </Link>
                            </p>
                        </div>

                        {/* divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-white text-gray-500 font-medium">or</span>
                            </div>
                        </div>
                    
                        <div>
                            {/* Google sign up */}
                            <button 
                                type="button"
                                onClick={handleGoogleSignIn}
                                disabled={loading || googleLoading}
                                className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-700 font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
                            >
                                {googleLoading ? (
                                    <div className="flex items-center justify-center">
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600 mr-2"></div>
                                        Signing up with Google...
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

                    </form>
                </div>
            </div>
        </div>
    )
}
