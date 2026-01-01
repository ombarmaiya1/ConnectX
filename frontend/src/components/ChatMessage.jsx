import React from 'react';

const ChatMessage = ({ message, darkMode }) => (
    <div className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'} mb-4`}>
        <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${message.sender === 'me'
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-br-sm'
                : darkMode
                    ? 'bg-white/10 text-white rounded-bl-sm'
                    : 'bg-gray-200 text-gray-900 rounded-bl-sm'
            }`}>
            <p className="text-sm">{message.text}</p>
            <span className={`text-xs mt-1 block ${message.sender === 'me' ? 'text-white/70' : darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>
                {message.time}
            </span>
        </div>
    </div>
);

export default ChatMessage;
