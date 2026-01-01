import React from 'react';
import { MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';

const UserCard = ({ user, darkMode, onConnect, onViewProfile }) => (
    <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${darkMode ? 'bg-white/5 border-white/10 hover:border-blue-500/50' : 'bg-white border-gray-200 hover:border-blue-500/50'
        }`}>
        <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
                <div className="text-4xl">{user.avatar}</div>
                <div>
                    <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {user.name}
                    </h3>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {user.role} Developer
                    </p>
                </div>
            </div>
            {user.online && (
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            )}
        </div>

        <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {user.bio}
        </p>

        <div className="flex items-center gap-2 mb-4 text-sm">
            <MapPin className={`w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{user.location}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
            {user.skills.map(skill => (
                <span
                    key={skill}
                    className={`px-3 py-1 rounded-lg text-xs font-medium ${darkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-600'
                        }`}
                >
                    {skill}
                </span>
            ))}
        </div>

        <div className="flex items-center gap-3 mb-4">
            {user.github && (
                <a
                    href={`https://github.com/${user.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                >
                    <Github className="w-4 h-4" />
                </a>
            )}
            {user.linkedin && (
                <a
                    href={`https://linkedin.com/in/${user.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                >
                    <Linkedin className="w-4 h-4" />
                </a>
            )}
        </div>

        <div className="flex gap-2">
            <button
                onClick={() => onConnect(user.id)}
                className={`flex-1 py-2.5 rounded-xl font-semibold transition-all duration-300 ${user.connected
                        ? darkMode
                            ? 'bg-white/10 text-gray-300'
                            : 'bg-gray-200 text-gray-700'
                        : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg hover:shadow-blue-500/50'
                    }`}
            >
                {user.connected ? 'Connected' : 'Connect'}
            </button>
            <button
                onClick={() => onViewProfile(user)}
                className={`px-4 py-2.5 rounded-xl font-semibold transition-all duration-300 ${darkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-200 hover:bg-gray-300'
                    }`}
            >
                <ExternalLink className="w-5 h-5" />
            </button>
        </div>
    </div>
);

export default UserCard;
