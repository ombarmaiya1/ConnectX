import React from 'react';
import { Bell, Search, Menu, Moon, Sun, Settings, LogOut, User } from 'lucide-react';
import Logo3D from './Logo3D';

const Navigation = ({
    darkMode,
    setDarkMode,
    currentUser,
    showMobileMenu,
    setShowMobileMenu,
    showProfileMenu,
    setShowProfileMenu,
    onLogout,
    onProfileClick
}) => (
    <nav className={`sticky top-0 z-50 backdrop-blur-xl border-b ${darkMode ? 'bg-gray-900/80 border-white/10' : 'bg-white/80 border-gray-200'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                <Logo3D size="small" darkMode={darkMode} />

                <div className="hidden md:flex items-center gap-4">
                    <div className="relative">
                        <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'
                            }`} />
                        <input
                            type="text"
                            placeholder="Search..."
                            className={`pl-10 pr-4 py-2 rounded-xl transition-all duration-300 outline-none border ${darkMode
                                    ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                    : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                }`}
                        />
                    </div>

                    <button className={`p-2 rounded-xl transition-colors relative ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                        }`}>
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`p-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                            }`}
                    >
                        {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
                    </button>

                    <div className="relative">
                        <button
                            onClick={() => setShowProfileMenu(!showProfileMenu)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                                }`}
                        >
                            <span className="text-2xl">{currentUser?.avatar || '👤'}</span>
                            <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                {currentUser?.name || 'User'}
                            </span>
                        </button>

                        {showProfileMenu && (
                            <div className={`absolute right-0 mt-2 w-48 rounded-xl shadow-lg border overflow-hidden ${darkMode ? 'bg-gray-800 border-white/10' : 'bg-white border-gray-200'
                                }`}>
                                <button
                                    onClick={onProfileClick}
                                    className={`w-full px-4 py-3 flex items-center gap-3 transition-colors ${darkMode ? 'hover:bg-white/10 text-white' : 'hover:bg-gray-50 text-gray-900'
                                        }`}
                                >
                                    <User className="w-4 h-4" />
                                    Profile
                                </button>
                                <button
                                    className={`w-full px-4 py-3 flex items-center gap-3 transition-colors ${darkMode ? 'hover:bg-white/10 text-white' : 'hover:bg-gray-50 text-gray-900'
                                        }`}
                                >
                                    <Settings className="w-4 h-4" />
                                    Settings
                                </button>
                                <button
                                    onClick={onLogout}
                                    className={`w-full px-4 py-3 flex items-center gap-3 transition-colors border-t ${darkMode ? 'hover:bg-white/10 text-red-400 border-white/10' : 'hover:bg-gray-50 text-red-600 border-gray-200'
                                        }`}
                                >
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <button
                    onClick={() => setShowMobileMenu(!showMobileMenu)}
                    className={`md:hidden p-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                        }`}
                >
                    <Menu className="w-6 h-6" />
                </button>
            </div>
        </div>
    </nav>
);

export default Navigation;
