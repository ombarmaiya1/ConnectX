import React, { useState } from 'react';
import { Eye, EyeOff, Sun, Moon } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import Logo3D from '../components/Logo3D';
import { techStack, roles } from '../utils/constants';

const Signup = ({ darkMode, setDarkMode, onSignup, onSwitchToLogin }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [selectedTech, setSelectedTech] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: '',
        bio: '',
        location: '',
        github: '',
        linkedin: '',
        twitter: ''
    });

    const toggleTech = (tech) => {
        setSelectedTech(prev =>
            prev.includes(tech) ? prev.filter(t => t !== tech) : [...prev, tech]
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password === formData.confirmPassword && formData.role && selectedTech.length > 0) {
            onSignup({ ...formData, skills: selectedTech });
        }
    };

    return (
        <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-500 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'
            }`}>
            <AnimatedBackground darkMode={darkMode} />

            <button
                onClick={() => setDarkMode(!darkMode)}
                className={`absolute top-6 right-6 p-3 rounded-xl backdrop-blur-xl transition-all duration-300 hover:scale-110 z-10 ${darkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-900/10 hover:bg-gray-900/20'
                    }`}
            >
                {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
            </button>

            <div className={`w-full max-w-2xl relative z-10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border transition-all duration-500 my-8 max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-gray-200'
                }`}>
                <div className="flex flex-col items-center mb-8">
                    <Logo3D size="large" darkMode={darkMode} />
                    <p className={`mt-4 text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Join the developer community
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                        <input
                            type="text"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className={`px-4 py-3.5 rounded-xl transition-all duration-300 outline-none border-2 ${darkMode
                                    ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                    : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                }`}
                            required
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className={`px-4 py-3.5 rounded-xl transition-all duration-300 outline-none border-2 ${darkMode
                                    ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                    : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                }`}
                            required
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className={`w-full px-4 pr-12 py-3.5 rounded-xl transition-all duration-300 outline-none border-2 ${darkMode
                                        ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                        : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                    }`}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={`absolute right-4 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                placeholder="Confirm Password"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                className={`w-full px-4 pr-12 py-3.5 rounded-xl transition-all duration-300 outline-none border-2 ${darkMode
                                        ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                        : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                    }`}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className={`absolute right-4 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <input
                        type="text"
                        placeholder="Location (e.g., San Francisco, CA)"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl transition-all duration-300 outline-none border-2 ${darkMode
                                ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                            }`}
                    />

                    <textarea
                        placeholder="Bio (Tell us about yourself)"
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl transition-all duration-300 outline-none border-2 resize-none ${darkMode
                                ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                            }`}
                        rows="3"
                    />

                    <div>
                        <label className={`block text-sm font-semibold mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            Select Your Role *
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                            {roles.map(role => (
                                <button
                                    key={role}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, role })}
                                    className={`py-3 px-4 rounded-xl font-semibold transition-all duration-300 border-2 ${formData.role === role
                                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent scale-105'
                                            : darkMode
                                                ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                                                : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className={`block text-sm font-semibold mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            Tech Stack * (Select at least one)
                        </label>
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-48 overflow-y-auto p-2 rounded-xl">
                            {techStack.map(tech => (
                                <button
                                    key={tech}
                                    type="button"
                                    onClick={() => toggleTech(tech)}
                                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-all duration-300 border ${selectedTech.includes(tech)
                                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent scale-105'
                                            : darkMode
                                                ? 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                                                : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    {tech}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                        <input
                            type="text"
                            placeholder="GitHub username"
                            value={formData.github}
                            onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                            className={`px-4 py-3 rounded-xl transition-all duration-300 outline-none border-2 ${darkMode
                                    ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                    : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                }`}
                        />
                        <input
                            type="text"
                            placeholder="LinkedIn username"
                            value={formData.linkedin}
                            onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                            className={`px-4 py-3 rounded-xl transition-all duration-300 outline-none border-2 ${darkMode
                                    ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                    : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                }`}
                        />
                        <input
                            type="text"
                            placeholder="Twitter username"
                            value={formData.twitter}
                            onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                            className={`px-4 py-3 rounded-xl transition-all duration-300 outline-none border-2 ${darkMode
                                    ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                    : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                }`}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={!formData.role || selectedTech.length === 0}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                        Create Account
                    </button>

                    <p className={`text-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Already have an account?{' '}
                        <button
                            type="button"
                            onClick={onSwitchToLogin}
                            className="text-blue-500 hover:text-blue-400 font-semibold transition-colors"
                        >
                            Login
                        </button>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Signup;
