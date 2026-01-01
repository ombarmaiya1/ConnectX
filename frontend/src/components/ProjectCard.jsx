import React from 'react';
import { Users, Clock } from 'lucide-react';

const ProjectCard = ({ project, darkMode, onJoin, currentUser }) => {
    const isMember = currentUser && project.members.includes(currentUser.name);
    const isFull = project.teamSize >= project.maxTeam;

    return (
        <div className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${darkMode ? 'bg-white/5 border-white/10 hover:border-purple-500/50' : 'bg-white border-gray-200 hover:border-purple-500/50'
            }`}>
            {project.urgent && (
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-red-500 text-white mb-3">
                    URGENT
                </span>
            )}

            <h3 className={`font-bold text-xl mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {project.title}
            </h3>

            <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
                {project.skills.map(skill => (
                    <span
                        key={skill}
                        className={`px-3 py-1 rounded-lg text-xs font-medium ${darkMode ? 'bg-purple-500/20 text-purple-400' : 'bg-purple-100 text-purple-600'
                            }`}
                    >
                        {skill}
                    </span>
                ))}
            </div>

            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Users className={`w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {project.teamSize}/{project.maxTeam} members
                    </span>
                </div>
                <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    by {project.creator}
                </div>
            </div>

            <button
                onClick={() => onJoin(project.id)}
                disabled={isFull || isMember}
                className={`w-full py-2.5 rounded-xl font-semibold transition-all duration-300 ${isMember
                        ? darkMode
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-green-100 text-green-600'
                        : isFull
                            ? darkMode
                                ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/50'
                    }`}
            >
                {isMember ? 'Already Joined' : isFull ? 'Team Full' : 'Join Project'}
            </button>
        </div>
    );
};

export default ProjectCard;
