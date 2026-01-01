import React from 'react';

const AnimatedBackground = ({ darkMode }) => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse ${darkMode ? 'bg-blue-500' : 'bg-blue-400'} -top-48 -left-48`}></div>
        <div className={`absolute w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse ${darkMode ? 'bg-purple-500' : 'bg-purple-400'} -bottom-48 -right-48`} style={{ animationDelay: '1s' }}></div>
        <div className={`absolute w-64 h-64 rounded-full blur-2xl opacity-10 animate-pulse ${darkMode ? 'bg-cyan-500' : 'bg-cyan-400'} top-1/2 left-1/2`} style={{ animationDelay: '2s' }}></div>
    </div>
);

export default AnimatedBackground;
