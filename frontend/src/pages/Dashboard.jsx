import React, { useState } from 'react';
import { Users, Briefcase, Calendar, MessageSquare, MessageCircle, Plus, Filter, Search, Send, X } from 'lucide-react';
import Navigation from '../components/Navigation';
import UserCard from '../components/UserCard';
import ProjectCard from '../components/ProjectCard';
import HackathonCard from '../components/HackathonCard';
import PostCard from '../components/PostCard';
import ChatMessage from '../components/ChatMessage';
import { mockUsers, mockProjects, mockHackathons, mockPosts, mockChats } from '../utils/constants';

const Dashboard = ({ darkMode, setDarkMode, currentUser, setCurrentUser, onLogout, onViewProfile }) => {
    const [activeTab, setActiveTab] = useState('findmates');
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterRole, setFilterRole] = useState('all');
    const [showFilters, setShowFilters] = useState(false);
    const [postContent, setPostContent] = useState('');
    const [selectedChat, setSelectedChat] = useState(null);
    const [messageInput, setMessageInput] = useState('');

    const [users, setUsers] = useState(mockUsers);
    const [projects, setProjects] = useState(mockProjects);
    const [hackathons, setHackathons] = useState(mockHackathons);
    const [communityPosts, setCommunityPosts] = useState(mockPosts);
    const [chats, setChats] = useState(mockChats);

    const handleConnect = (userId) => {
        setUsers(users.map(user =>
            user.id === userId ? { ...user, connected: !user.connected } : user
        ));
    };

    const handleJoinProject = (projectId) => {
        setProjects(projects.map(project => {
            if (project.id === projectId && project.teamSize < project.maxTeam && currentUser && !project.members.includes(currentUser.name)) {
                return {
                    ...project,
                    teamSize: project.teamSize + 1,
                    members: [...project.members, currentUser.name]
                };
            }
            return project;
        }));
    };

    const handleRegisterHackathon = (hackathonId) => {
        setHackathons(hackathons.map(hackathon =>
            hackathon.id === hackathonId ? { ...hackathon, registered: !hackathon.registered } : hackathon
        ));
    };

    const handleLikePost = (postId) => {
        setCommunityPosts(communityPosts.map(post =>
            post.id === postId
                ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
                : post
        ));
    };

    const handleCreatePost = () => {
        if (postContent.trim() && currentUser) {
            const newPost = {
                id: Date.now(),
                author: currentUser.name,
                avatar: currentUser.avatar,
                time: 'Just now',
                content: postContent,
                likes: 0,
                comments: 0,
                liked: false
            };
            setCommunityPosts([newPost, ...communityPosts]);
            setPostContent('');
        }
    };

    const handleSendMessage = () => {
        if (messageInput.trim() && selectedChat) {
            const newMessage = {
                id: Date.now(),
                text: messageInput,
                sender: 'me',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setChats(chats.map(chat => {
                if (chat.id === selectedChat.id) {
                    return {
                        ...chat,
                        messages: [...chat.messages, newMessage],
                        lastMessage: messageInput,
                        time: 'Just now'
                    };
                }
                return chat;
            }));

            setMessageInput('');
        }
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesRole = filterRole === 'all' || user.role === filterRole;
        return matchesSearch && matchesRole;
    });

    const tabs = [
        { id: 'findmates', label: 'Find Mates', icon: Users },
        { id: 'projects', label: 'Projects', icon: Briefcase },
        { id: 'hackathons', label: 'Hackathons', icon: Calendar },
        { id: 'community', label: 'Community', icon: MessageSquare },
        { id: 'messages', label: 'Messages', icon: MessageCircle }
    ];

    return (
        <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
            <Navigation
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                currentUser={currentUser}
                showMobileMenu={showMobileMenu}
                setShowMobileMenu={setShowMobileMenu}
                showProfileMenu={showProfileMenu}
                setShowProfileMenu={setShowProfileMenu}
                onLogout={onLogout}
                onProfileClick={() => onViewProfile(currentUser)}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Tabs */}
                <div className={`flex gap-2 mb-8 overflow-x-auto pb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap ${activeTab === tab.id
                                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                                        : darkMode
                                            ? 'bg-white/5 hover:bg-white/10'
                                            : 'bg-white hover:bg-gray-100'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Find Mates Tab */}
                {activeTab === 'findmates' && (
                    <div>
                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <div className="flex-1 relative">
                                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'
                                    }`} />
                                <input
                                    type="text"
                                    placeholder="Search by name or skills..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className={`w-full pl-10 pr-4 py-3 rounded-xl transition-all duration-300 outline-none border ${darkMode
                                            ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                            : 'bg-white border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                        }`}
                                />
                            </div>
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${darkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-white hover:bg-gray-100'
                                    }`}
                            >
                                <Filter className="w-5 h-5" />
                                Filters
                            </button>
                        </div>

                        {showFilters && (
                            <div className={`p-4 rounded-xl mb-6 ${darkMode ? 'bg-white/5' : 'bg-white'}`}>
                                <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Filter by Role
                                </label>
                                <div className="flex gap-2">
                                    {['all', 'Frontend', 'Backend', 'Full-Stack'].map(role => (
                                        <button
                                            key={role}
                                            onClick={() => setFilterRole(role)}
                                            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${filterRole === role
                                                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                                                    : darkMode
                                                        ? 'bg-white/5 text-gray-300 hover:bg-white/10'
                                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }`}
                                        >
                                            {role === 'all' ? 'All' : role}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredUsers.map(user => (
                                <UserCard
                                    key={user.id}
                                    user={user}
                                    darkMode={darkMode}
                                    onConnect={handleConnect}
                                    onViewProfile={onViewProfile}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Projects Tab */}
                {activeTab === 'projects' && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map(project => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                darkMode={darkMode}
                                onJoin={handleJoinProject}
                                currentUser={currentUser}
                            />
                        ))}
                    </div>
                )}

                {/* Hackathons Tab */}
                {activeTab === 'hackathons' && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {hackathons.map(hackathon => (
                            <HackathonCard
                                key={hackathon.id}
                                hackathon={hackathon}
                                darkMode={darkMode}
                                onRegister={handleRegisterHackathon}
                            />
                        ))}
                    </div>
                )}

                {/* Community Tab */}
                {activeTab === 'community' && (
                    <div className="max-w-2xl mx-auto">
                        <div className={`p-6 rounded-2xl border mb-6 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'
                            }`}>
                            <textarea
                                placeholder="Share your thoughts with the community..."
                                value={postContent}
                                onChange={(e) => setPostContent(e.target.value)}
                                className={`w-full px-4 py-3 rounded-xl transition-all duration-300 outline-none border resize-none ${darkMode
                                        ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                        : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                    }`}
                                rows="3"
                            />
                            <button
                                onClick={handleCreatePost}
                                disabled={!postContent.trim()}
                                className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Plus className="w-5 h-5 inline mr-2" />
                                Post
                            </button>
                        </div>

                        <div className="space-y-4">
                            {communityPosts.map(post => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    darkMode={darkMode}
                                    onLike={handleLikePost}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Messages Tab */}
                {activeTab === 'messages' && (
                    <div className="grid md:grid-cols-3 gap-6 h-[calc(100vh-250px)]">
                        {/* Chat List */}
                        <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'
                            }`}>
                            <div className="p-4 border-b border-white/10">
                                <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                    Messages
                                </h3>
                            </div>
                            <div className="overflow-y-auto h-full">
                                {chats.map(chat => (
                                    <button
                                        key={chat.id}
                                        onClick={() => setSelectedChat(chat)}
                                        className={`w-full p-4 flex items-start gap-3 transition-colors border-b ${selectedChat?.id === chat.id
                                                ? darkMode
                                                    ? 'bg-blue-500/20 border-white/10'
                                                    : 'bg-blue-50 border-gray-200'
                                                : darkMode
                                                    ? 'hover:bg-white/5 border-white/5'
                                                    : 'hover:bg-gray-50 border-gray-100'
                                            }`}
                                    >
                                        <div className="relative">
                                            <span className="text-2xl">{chat.avatar}</span>
                                            {chat.online && (
                                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
                                            )}
                                        </div>
                                        <div className="flex-1 text-left">
                                            <div className="flex items-center justify-between mb-1">
                                                <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                                    {chat.name}
                                                </h4>
                                                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                                                    {chat.time}
                                                </span>
                                            </div>
                                            <p className={`text-sm truncate ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                {chat.lastMessage}
                                            </p>
                                        </div>
                                        {chat.unread > 0 && (
                                            <div className="bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                                {chat.unread}
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Chat Window */}
                        <div className={`md:col-span-2 rounded-2xl border flex flex-col ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'
                            }`}>
                            {selectedChat ? (
                                <>
                                    <div className={`p-4 border-b flex items-center justify-between ${darkMode ? 'border-white/10' : 'border-gray-200'
                                        }`}>
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl">{selectedChat.avatar}</span>
                                            <div>
                                                <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                                    {selectedChat.name}
                                                </h3>
                                                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                    {selectedChat.online ? 'Online' : 'Offline'}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setSelectedChat(null)}
                                            className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                                                }`}
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="flex-1 overflow-y-auto p-4">
                                        {selectedChat.messages.map(message => (
                                            <ChatMessage key={message.id} message={message} darkMode={darkMode} />
                                        ))}
                                    </div>

                                    <div className={`p-4 border-t ${darkMode ? 'border-white/10' : 'border-gray-200'}`}>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                placeholder="Type a message..."
                                                value={messageInput}
                                                onChange={(e) => setMessageInput(e.target.value)}
                                                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                                className={`flex-1 px-4 py-3 rounded-xl transition-all duration-300 outline-none border ${darkMode
                                                        ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white placeholder-gray-500'
                                                        : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-400'
                                                    }`}
                                            />
                                            <button
                                                onClick={handleSendMessage}
                                                disabled={!messageInput.trim()}
                                                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                <Send className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="flex-1 flex items-center justify-center">
                                    <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                        Select a chat to start messaging
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
