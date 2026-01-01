import React, { useState } from 'react';
import { MapPin, Mail, Briefcase, Calendar, Github, Linkedin, Twitter, Edit, Camera, Eye, EyeOff, Upload, Trophy, Star, ChartLine, Target, Folder, Users as UsersIcon, Heart, MessageCircle, Share2, Bookmark, X } from 'lucide-react';
import Navigation from '../components/Navigation';

const EnhancedProfile = ({ darkMode, setDarkMode, user, currentUser, onLogout, onBack }) => {
    const profileUser = user || currentUser;
    const [showEditModal, setShowEditModal] = useState(false);
    const [profileImage, setProfileImage] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [likedPosts, setLikedPosts] = useState(new Set());
    const [savedPosts, setSavedPosts] = useState(new Set());

    const [formData, setFormData] = useState({
        name: profileUser?.name || '',
        email: profileUser?.email || '',
        location: profileUser?.location || '',
        bio: profileUser?.bio || '',
        password: '',
        confirmPassword: ''
    });

    const stats = [
        { icon: Folder, label: 'Projects', value: profileUser?.projects?.length || 12, gradient: 'from-cyan-500 to-blue-500' },
        { icon: UsersIcon, label: 'Connections', value: 145, gradient: 'from-blue-500 to-indigo-500' },
        { icon: Star, label: 'Rating', value: '4.8', gradient: 'from-amber-500 to-orange-500' },
        { icon: UsersIcon, label: 'Teams', value: 8, gradient: 'from-emerald-500 to-teal-500' }
    ];

    const achievements = [
        { icon: Trophy, title: 'Top Contributor 2024', desc: 'Awarded for outstanding community engagement', gradient: 'from-yellow-400 to-amber-500' },
        { icon: Star, title: '5-Star Teammate', desc: 'Consistently rated highly by collaborators', gradient: 'from-cyan-500 to-blue-500' },
        { icon: ChartLine, title: 'Rising Star', desc: 'Fastest growing contributor this quarter', gradient: 'from-emerald-500 to-teal-500' },
        { icon: Target, title: 'Goal Achiever', desc: 'Completed 100% of quarterly objectives', gradient: 'from-purple-500 to-pink-500' }
    ];

    const posts = [
        {
            id: 1,
            content: "Just completed a full-stack project using React, Node.js, and MongoDB! 🚀 The journey was challenging but incredibly rewarding.",
            image: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800",
            timestamp: "2 days ago",
            likes: 124,
            comments: 18
        },
        {
            id: 2,
            content: "Attended an amazing tech conference today! 💡 Great insights on AI/ML integration in modern web applications.",
            image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
            timestamp: "5 days ago",
            likes: 89,
            comments: 12
        }
    ];

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => setProfileImage(event.target.result);
            reader.readAsDataURL(file);
        }
    };

    const toggleLike = (postId) => {
        setLikedPosts(prev => {
            const newSet = new Set(prev);
            if (newSet.has(postId)) {
                newSet.delete(postId);
            } else {
                newSet.add(postId);
            }
            return newSet;
        });
    };

    const toggleSave = (postId) => {
        setSavedPosts(prev => {
            const newSet = new Set(prev);
            if (newSet.has(postId)) {
                newSet.delete(postId);
            } else {
                newSet.add(postId);
            }
            return newSet;
        });
    };

    return (
        <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
            {/* Background Orbs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0s' }}></div>
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <Navigation
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                currentUser={currentUser}
                showMobileMenu={false}
                setShowMobileMenu={() => { }}
                showProfileMenu={false}
                setShowProfileMenu={() => { }}
                onLogout={onLogout}
                onProfileClick={() => { }}
            />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
                <button
                    onClick={onBack}
                    className={`mb-6 px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${darkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-white hover:bg-gray-100'
                        }`}
                >
                    ← Back to Dashboard
                </button>

                {/* Profile Card */}
                <div className={`rounded-3xl border overflow-hidden mb-6 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'
                    }`}>
                    {/* Header Banner */}
                    <div className="h-56 bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 to-transparent blur-2xl"></div>
                    </div>

                    <div className="px-8 pb-8 relative z-10">
                        {/* Avatar & Info */}
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 -mt-16">
                            {/* Avatar */}
                            <div className="relative group z-20">
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative w-36 h-36 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 p-1">
                                    <div className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden ${darkMode ? 'bg-gray-900' : 'bg-white'
                                        }`}>
                                        {profileImage ? (
                                            <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-5xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 text-transparent bg-clip-text">
                                                {profileUser?.name?.charAt(0) || 'U'}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <label className="absolute bottom-2 right-2 w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg z-30">
                                    <Camera className="w-5 h-5 text-white" />
                                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                </label>
                            </div>

                            {/* Profile Info */}
                            <div className="flex-1 text-center md:text-left mt-4 relative z-20">
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                                    <div>
                                        <h1 className={`text-4xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                            {profileUser?.name || 'User'}
                                        </h1>
                                        <p className="text-cyan-400 text-xl mb-4">{profileUser?.role} Developer</p>

                                        {/* Social Links */}
                                        <div className="flex gap-3 justify-center md:justify-start">
                                            {profileUser?.github && (
                                                <a href={`https://github.com/${profileUser.github}`} target="_blank" rel="noopener noreferrer"
                                                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110 ${darkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                                                        }`}>
                                                    <Github className="w-5 h-5" />
                                                </a>
                                            )}
                                            {profileUser?.linkedin && (
                                                <a href={`https://linkedin.com/in/${profileUser.linkedin}`} target="_blank" rel="noopener noreferrer"
                                                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110 ${darkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                                                        }`}>
                                                    <Linkedin className="w-5 h-5" />
                                                </a>
                                            )}
                                            {profileUser?.twitter && (
                                                <a href={`https://twitter.com/${profileUser.twitter}`} target="_blank" rel="noopener noreferrer"
                                                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110 ${darkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                                                        }`}>
                                                    <Twitter className="w-5 h-5" />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setShowEditModal(true)}
                                        className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2 justify-center mx-auto md:mx-0 whitespace-nowrap"
                                    >
                                        <Edit className="w-5 h-5" />
                                        Edit Profile
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                    <div key={index} className={`relative p-5 rounded-2xl border transition-all duration-300 hover:scale-105 hover:-translate-y-2 ${darkMode ? 'bg-white/5 border-white/10 hover:border-cyan-500/30' : 'bg-gray-50 border-gray-200 hover:border-cyan-500/30'
                                        }`}>
                                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${stat.gradient} flex items-center justify-center mb-3 shadow-lg`}>
                                            <Icon className="w-5 h-5 text-white" />
                                        </div>
                                        <div className={`text-3xl font-bold mb-1 bg-gradient-to-r ${stat.gradient} text-transparent bg-clip-text`}>
                                            {stat.value}
                                        </div>
                                        <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Contact Info */}
                        <div className="mt-8 pt-8 border-t border-white/10">
                            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                Contact Information
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center">
                                        <MapPin className="w-5 h-5 text-cyan-400" />
                                    </div>
                                    <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{profileUser?.location || 'Location'}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 flex items-center justify-center">
                                        <Mail className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{profileUser?.email || 'Email'}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center">
                                        <Briefcase className="w-5 h-5 text-indigo-400" />
                                    </div>
                                    <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>5 years experience</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center">
                                        <Calendar className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Joined January 2024</span>
                                </div>
                            </div>
                        </div>

                        {/* About */}
                        <div className="mt-8 pt-8 border-t border-white/10">
                            <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                About Me
                            </h2>
                            <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                {profileUser?.bio || 'No bio available'}
                            </p>
                        </div>

                        {/* Skills */}
                        <div className="mt-8 pt-8 border-t border-white/10">
                            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                Skills & Technologies
                            </h2>
                            <div className="flex flex-wrap gap-3">
                                {(profileUser?.skills || ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'MongoDB', 'Docker', 'GraphQL']).map(skill => (
                                    <span key={skill} className="px-5 py-2.5 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl font-medium hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/20 transition-all cursor-pointer">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Achievements */}
                        <div className="mt-8 pt-8 border-t border-white/10">
                            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                Achievements & Awards
                            </h2>
                            <div className="grid md:grid-cols-2 gap-5">
                                {achievements.map((achievement, index) => {
                                    const Icon = achievement.icon;
                                    return (
                                        <div key={index} className={`flex items-start gap-4 p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${darkMode ? 'bg-white/5 border-white/10 hover:border-cyan-500/30' : 'bg-gray-50 border-gray-200 hover:border-cyan-500/30'
                                            }`}>
                                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${achievement.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                                                <Icon className="w-7 h-7 text-white" />
                                            </div>
                                            <div>
                                                <h3 className={`font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                                    {achievement.title}
                                                </h3>
                                                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                    {achievement.desc}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Posts Section */}
                <div className={`rounded-3xl border overflow-hidden ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'
                    }`}>
                    <div className="p-8">
                        <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            Posts & Activity
                        </h2>
                        <div className="space-y-6">
                            {posts.map(post => (
                                <div key={post.id} className={`rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 ${darkMode ? 'bg-white/5 border-white/10 hover:border-cyan-500/30' : 'bg-gray-50 border-gray-200 hover:border-cyan-500/30'
                                    }`}>
                                    {/* Post Header */}
                                    <div className="p-5 flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 p-0.5">
                                            <div className={`w-full h-full rounded-full flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
                                                {profileImage ? (
                                                    <img src={profileImage} alt="" className="w-full h-full rounded-full object-cover" />
                                                ) : (
                                                    <span className="text-cyan-400 font-bold">{profileUser?.name?.charAt(0)}</span>
                                                )}
                                            </div>
                                        </div>
                                        <div>
                                            <div className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                                {profileUser?.name}
                                            </div>
                                            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                {post.timestamp}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Post Content */}
                                    <div className="px-5 pb-4">
                                        <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{post.content}</p>
                                    </div>

                                    {/* Post Image */}
                                    {post.image && (
                                        <div className="overflow-hidden">
                                            <img src={post.image} alt="" className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500" />
                                        </div>
                                    )}

                                    {/* Post Actions */}
                                    <div className="p-5 border-t border-white/10 flex items-center gap-6">
                                        <button
                                            onClick={() => toggleLike(post.id)}
                                            className={`flex items-center gap-2 transition-all hover:scale-110 ${likedPosts.has(post.id) ? 'text-red-500' : darkMode ? 'text-gray-400 hover:text-red-400' : 'text-gray-600 hover:text-red-500'
                                                }`}
                                        >
                                            <Heart className={`w-5 h-5 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                                            <span className="text-sm font-medium">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                                        </button>
                                        <button className={`flex items-center gap-2 transition-all hover:scale-110 ${darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-500'
                                            }`}>
                                            <MessageCircle className="w-5 h-5" />
                                            <span className="text-sm font-medium">{post.comments}</span>
                                        </button>
                                        <button className={`flex items-center gap-2 transition-all hover:scale-110 ml-auto ${darkMode ? 'text-gray-400 hover:text-green-400' : 'text-gray-600 hover:text-green-500'
                                            }`}>
                                            <Share2 className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => toggleSave(post.id)}
                                            className={`flex items-center gap-2 transition-all hover:scale-110 ${savedPosts.has(post.id) ? 'text-amber-500' : darkMode ? 'text-gray-400 hover:text-amber-400' : 'text-gray-600 hover:text-amber-500'
                                                }`}
                                        >
                                            <Bookmark className={`w-5 h-5 ${savedPosts.has(post.id) ? 'fill-current' : ''}`} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Profile Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowEditModal(false)}>
                    <div className={`max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border ${darkMode ? 'bg-gray-900 border-white/10' : 'bg-white border-gray-200'
                        }`} onClick={(e) => e.stopPropagation()}>
                        <div className="p-8">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text flex items-center gap-3">
                                    <Edit className="w-8 h-8 text-cyan-400" />
                                    Edit Profile
                                </h2>
                                <button onClick={() => setShowEditModal(false)} className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                                    }`}>
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="space-y-6">
                                {/* Profile Photo */}
                                <div>
                                    <label className={`block text-sm font-medium mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Profile Photo
                                    </label>
                                    <div className="flex items-center gap-6">
                                        <div className="w-24 h-24 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 p-0.5">
                                            <div className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden ${darkMode ? 'bg-gray-900' : 'bg-white'
                                                }`}>
                                                {profileImage ? (
                                                    <img src={profileImage} alt="" className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="text-2xl text-cyan-400">{profileUser?.name?.charAt(0)}</span>
                                                )}
                                            </div>
                                        </div>
                                        <label className="px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl cursor-pointer hover:bg-cyan-500/20 transition-all flex items-center gap-2">
                                            <Upload className="w-5 h-5" />
                                            Upload Photo
                                            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                        </label>
                                    </div>
                                </div>

                                {/* Form Fields */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className={`w-full px-4 py-3 rounded-xl border transition-all ${darkMode
                                                ? 'bg-white/5 border-white/10 focus:border-cyan-500 text-white'
                                                : 'bg-gray-50 border-gray-200 focus:border-cyan-500 text-gray-900'
                                                } outline-none`}
                                        />
                                    </div>
                                    <div>
                                        <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className={`w-full px-4 py-3 rounded-xl border transition-all ${darkMode
                                                ? 'bg-white/5 border-white/10 focus:border-cyan-500 text-white'
                                                : 'bg-gray-50 border-gray-200 focus:border-cyan-500 text-gray-900'
                                                } outline-none`}
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="relative">
                                        <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Password
                                        </label>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            className={`w-full px-4 py-3 pr-12 rounded-xl border transition-all ${darkMode
                                                ? 'bg-white/5 border-white/10 focus:border-cyan-500 text-white'
                                                : 'bg-gray-50 border-gray-200 focus:border-cyan-500 text-gray-900'
                                                } outline-none`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-11 text-gray-400 hover:text-cyan-400"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                    <div className="relative">
                                        <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                            Confirm Password
                                        </label>
                                        <input
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            value={formData.confirmPassword}
                                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                            className={`w-full px-4 py-3 pr-12 rounded-xl border transition-all ${darkMode
                                                ? 'bg-white/5 border-white/10 focus:border-cyan-500 text-white'
                                                : 'bg-gray-50 border-gray-200 focus:border-cyan-500 text-gray-900'
                                                } outline-none`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-4 top-11 text-gray-400 hover:text-cyan-400"
                                        >
                                            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Location
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        className={`w-full px-4 py-3 rounded-xl border transition-all ${darkMode
                                            ? 'bg-white/5 border-white/10 focus:border-cyan-500 text-white'
                                            : 'bg-gray-50 border-gray-200 focus:border-cyan-500 text-gray-900'
                                            } outline-none`}
                                    />
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Bio
                                    </label>
                                    <textarea
                                        value={formData.bio}
                                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                        rows="4"
                                        className={`w-full px-4 py-3 rounded-xl border transition-all resize-none ${darkMode
                                            ? 'bg-white/5 border-white/10 focus:border-cyan-500 text-white'
                                            : 'bg-gray-50 border-gray-200 focus:border-cyan-500 text-gray-900'
                                            } outline-none`}
                                    />
                                </div>

                                {/* Actions */}
                                <div className="flex gap-4 pt-6">
                                    <button
                                        onClick={() => setShowEditModal(false)}
                                        className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
                                    >
                                        Save Changes
                                    </button>
                                    <button
                                        onClick={() => setShowEditModal(false)}
                                        className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all border ${darkMode
                                            ? 'border-white/10 hover:bg-white/10'
                                            : 'border-gray-200 hover:bg-gray-100'
                                            }`}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EnhancedProfile;
