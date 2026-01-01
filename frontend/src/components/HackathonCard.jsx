import React from 'react';
import { Calendar, Users, Trophy, Clock } from 'lucide-react';

const HackathonCard = ({ hackathon, darkMode, onRegister }) => (
    <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${darkMode ? 'bg-white/5 border-white/10 hover:border-cyan-500/50' : 'bg-white border-gray-200 hover:border-cyan-500/50'
        }`}>
        <h3 className={`font-bold text-xl mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {hackathon.name}
        </h3>

        <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {hackathon.description}
        </p>

        <div className="space-y-3 mb-4">
            <div className="flex items-center gap-3">
                <Calendar className={`w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {new Date(hackathon.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
            </div>

            <div className="flex items-center gap-3">
                <Clock className={`w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {hackathon.days} days away
                </span>
            </div>

            <div className="flex items-center gap-3">
                <Users className={`w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {hackathon.participants.toLocaleString()} participants
                </span>
            </div>

            <div className="flex items-center gap-3">
                <Trophy className={`w-4 h-4 ${darkMode ? 'text-yellow-500' : 'text-yellow-600'}`} />
                <span className={`text-sm font-bold ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>
                    {hackathon.prize} in prizes
                </span>
            </div>
        </div>

        <button
            onClick={() => onRegister(hackathon.id)}
            className={`w-full py-2.5 rounded-xl font-semibold transition-all duration-300 ${hackathon.registered
                    ? darkMode
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-green-100 text-green-600'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-lg hover:shadow-cyan-500/50'
                }`}
        >
            {hackathon.registered ? 'Registered ✓' : 'Register Now'}
        </button>
    </div>
);

export default HackathonCard;
