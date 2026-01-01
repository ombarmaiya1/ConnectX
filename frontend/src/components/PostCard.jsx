import React from 'react';
import { Heart, MessageCircle, Share2 } from 'lucide-react';

const PostCard = ({ post, darkMode, onLike }) => (
    <div className={`p-6 rounded-2xl border transition-all duration-300 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'
        }`}>
        <div className="flex items-start gap-4 mb-4">
            <div className="text-3xl">{post.avatar}</div>
            <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                    <h4 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {post.author}
                    </h4>
                    <span className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                        {post.time}
                    </span>
                </div>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {post.content}
                </p>
            </div>
        </div>

        <div className="flex items-center gap-6 pt-4 border-t border-white/10">
            <button
                onClick={() => onLike(post.id)}
                className={`flex items-center gap-2 transition-colors ${post.liked
                        ? 'text-red-500'
                        : darkMode ? 'text-gray-400 hover:text-red-400' : 'text-gray-600 hover:text-red-500'
                    }`}
            >
                <Heart className={`w-5 h-5 ${post.liked ? 'fill-current' : ''}`} />
                <span className="text-sm font-medium">{post.likes}</span>
            </button>

            <button className={`flex items-center gap-2 transition-colors ${darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-500'
                }`}>
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium">{post.comments}</span>
            </button>

            <button className={`flex items-center gap-2 transition-colors ${darkMode ? 'text-gray-400 hover:text-green-400' : 'text-gray-600 hover:text-green-500'
                }`}>
                <Share2 className="w-5 h-5" />
            </button>
        </div>
    </div>
);

export default PostCard;
