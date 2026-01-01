import React from 'react';
import { Code2 } from 'lucide-react';

const Logo3D = ({ size = 'large', darkMode, onClick }) => (
    <div
        className={`${size === 'large' ? 'text-5xl' : 'text-3xl'} font-bold flex items-center gap-3 animate-float cursor-pointer`}
        onClick={onClick}
    >
        <div className={`relative ${size === 'large' ? 'w-16 h-16' : 'w-10 h-10'}`}>
            <div className={`absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 rounded-xl ${size === 'large' ? 'rotate-6' : 'rotate-3'} animate-spin-slow`}></div>
            <div className={`absolute inset-1 ${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-lg flex items-center justify-center`}>
                <Code2 className={`${size === 'large' ? 'w-8 h-8' : 'w-5 h-5'} text-blue-500`} />
            </div>
        </div>
        <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 text-transparent bg-clip-text">
            ConnectX
        </span>
    </div>
);

export default Logo3D;
