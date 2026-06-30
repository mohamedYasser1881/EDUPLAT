import { useState, useEffect } from 'react';
import { auth } from '../../lib/api';
import { motion } from 'motion/react';
import {
  User,
  Mail,
  Phone,
  Calendar,
  Edit2,
  Save,
  X,
  Camera,
  Award,
  BookOpen,
  Trophy,
  Clock,
  Shield,
  Bell,
  Globe,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [showPassword, setShowPassword] = useState(false);

  // User Data State
  const [userData, setUserData] = useState({
    // Personal Info
    fullName: 'Ahmed Mohamed',
    email: 'ahmed.mohamed@eduPlat.com',
    phone: '+20 123 456 7890',
    dateOfBirth: '1998-05-15',
    gender: 'Male',
    address: 'Cairo, Egypt',
    bio: 'Passionate learner interested in AI and Machine Learning',
    
    // Academic Info
    studentId: 'STD-2024-001234',
    enrollmentDate: '2024-01-15',
    major: 'Computer Science',
    level: 'Advanced',
    institution: 'EduPlat Academy',
    gpa: '3.85',
    
    // Stats
    coursesCompleted: 12,
    coursesInProgress: 5,
    totalPoints: 2450,
    achievements: 18,
    studyHours: 156,
    
    // Settings
    language: 'English',
    timezone: 'GMT+2',
    notifications: true,
    emailNotifications: true,
    profileVisibility: 'public',
    
    // Security
    password: '********',
    twoFactorAuth: false,
  });

  const [editedData, setEditedData] = useState(userData);

  // ── Load profile from API ──────────────────────────────────────────────────
  useEffect(() => {
    auth.me().then((me: any) => {
      if (!me) return;
      setUserData(prev => ({
        ...prev,
        fullName: me.fullName ?? prev.fullName,
        email:    me.email ?? prev.email,
        studentId: me.id ? `STD-${me.id}` : prev.studentId,
      }));
    }).catch(() => {/* keep defaults if not logged in */});
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
    setEditedData(userData);
  };

  const handleSave = () => {
    setUserData(editedData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData(userData);
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setEditedData((prev) => ({ ...prev, [field]: value }));
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: Globe },
  ];

  const stats = [
    { label: 'Courses Completed', value: userData.coursesCompleted, icon: BookOpen, color: 'text-purple-500', bgColor: 'bg-purple-500/10' },
    { label: 'In Progress', value: userData.coursesInProgress, icon: Clock, color: 'text-blue-500', bgColor: 'bg-blue-500/10' },
    { label: 'Total Points', value: userData.totalPoints, icon: Trophy, color: 'text-amber-500', bgColor: 'bg-amber-500/10' },
    { label: 'Achievements', value: userData.achievements, icon: Award, color: 'text-green-500', bgColor: 'bg-green-500/10' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header with Profile Picture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 p-8 mb-6"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Profile Picture */}
            <div className="relative group">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 p-1">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                  <User className="w-16 h-16 text-purple-500" />
                </div>
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-purple-600 rounded-full hover:bg-purple-700 transition-colors group-hover:scale-110 transform">
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-white mb-2">
                {userData.fullName}
              </h1>
              <p className="text-slate-400 mb-1">{userData.email}</p>
              <p className="text-sm text-slate-500 mb-3">Student ID: {userData.studentId}</p>
              <p className="text-slate-300 max-w-2xl">{userData.bio}</p>
            </div>

            {/* Edit Button */}
            <div>
              {!isEditing ? (
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Profile
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-800">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${stat.bgColor} rounded-xl p-4 text-center`}
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 overflow-hidden">
          {/* Tab Headers */}
          <div className="flex border-b border-slate-800 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {/* Personal Info Tab */}
            {activeTab === 'personal' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <h2 className="text-2xl font-bold text-white">Personal Information</h2>

                {/* Basic Information */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-slate-300 border-b border-slate-800 pb-2">Basic Information</h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="md:col-span-2">
                      <label className="flex items-center gap-2 text-slate-400 mb-2 text-sm">
                        <User className="w-4 h-4" />
                        Full Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedData.fullName}
                          onChange={(e) => handleInputChange('fullName', e.target.value)}
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:bg-slate-800"
                        />
                      ) : (
                        <p className="text-white text-lg px-4 py-3 bg-slate-800/30 rounded-lg">{userData.fullName}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="flex items-center gap-2 text-slate-400 mb-2 text-sm">
                        <Mail className="w-4 h-4" />
                        Email Address
                      </label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={editedData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:bg-slate-800"
                        />
                      ) : (
                        <p className="text-white text-lg px-4 py-3 bg-slate-800/30 rounded-lg break-all">{userData.email}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="flex items-center gap-2 text-slate-400 mb-2 text-sm">
                        <Phone className="w-4 h-4" />
                        Phone Number
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={editedData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:bg-slate-800"
                        />
                      ) : (
                        <p className="text-white text-lg px-4 py-3 bg-slate-800/30 rounded-lg">{userData.phone}</p>
                      )}
                    </div>

                    {/* Date of Birth */}
                    <div>
                      <label className="flex items-center gap-2 text-slate-400 mb-2 text-sm">
                        <Calendar className="w-4 h-4" />
                        Date of Birth
                      </label>
                      {isEditing ? (
                        <input
                          type="date"
                          value={editedData.dateOfBirth}
                          onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:bg-slate-800"
                        />
                      ) : (
                        <p className="text-white text-lg px-4 py-3 bg-slate-800/30 rounded-lg">{new Date(userData.dateOfBirth).toLocaleDateString()}</p>
                      )}
                    </div>

                    {/* Gender */}
                    <div>
                      <label className="flex items-center gap-2 text-slate-400 mb-2 text-sm">
                        <User className="w-4 h-4" />
                        Gender
                      </label>
                      {isEditing ? (
                        <select
                          value={editedData.gender}
                          onChange={(e) => handleInputChange('gender', e.target.value)}
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:bg-slate-800"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      ) : (
                        <p className="text-white text-lg px-4 py-3 bg-slate-800/30 rounded-lg">{userData.gender}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* About */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-slate-300 border-b border-slate-800 pb-2">About</h3>

                  <div>
                    <label className="flex items-center gap-2 text-slate-400 mb-2 text-sm">
                      <Edit2 className="w-4 h-4" />
                      Bio
                    </label>
                    {isEditing ? (
                      <textarea
                        value={editedData.bio}
                        onChange={(e) => handleInputChange('bio', e.target.value)}
                        rows={4}
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 resize-none focus:bg-slate-800"
                        placeholder="Tell us about yourself..."
                      />
                    ) : (
                      <p className="text-white text-lg px-4 py-3 bg-slate-800/30 rounded-lg leading-relaxed">{userData.bio}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Security Settings</h2>
                
                {/* Password */}
                <div>
                  <label className="flex items-center gap-2 text-slate-400 mb-2">
                    <Lock className="w-4 h-4" />
                    Password
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={userData.password}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 disabled:opacity-50"
                      />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {!isEditing && (
                      <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                        Change
                      </button>
                    )}
                  </div>
                </div>

                {/* Two-Factor Authentication */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">Two-Factor Authentication</h3>
                      <p className="text-slate-400 text-sm">Add an extra layer of security to your account</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editedData.twoFactorAuth}
                        onChange={(e) => handleInputChange('twoFactorAuth', e.target.checked)}
                        className="sr-only peer"
                        disabled={!isEditing}
                      />
                      <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                    </label>
                  </div>
                </div>

                {/* Login History */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-4">Recent Login Activity</h3>
                  <div className="space-y-3">
                    {[
                      { device: 'Windows PC - Chrome', location: 'Cairo, Egypt', time: '2 hours ago', current: true },
                      { device: 'iPhone 14 - Safari', location: 'Cairo, Egypt', time: 'Yesterday', current: false },
                      { device: 'MacBook Pro - Firefox', location: 'Alexandria, Egypt', time: '3 days ago', current: false },
                    ].map((login, index) => (
                      <div key={index} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-white font-medium">{login.device}</p>
                            <p className="text-slate-400 text-sm">{login.location} • {login.time}</p>
                          </div>
                          {login.current && (
                            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-medium">
                              Current
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Preferences</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Language */}
                  <div>
                    <label className="flex items-center gap-2 text-slate-400 mb-2">
                      <Globe className="w-4 h-4" />
                      Language
                    </label>
                    {isEditing ? (
                      <select
                        value={editedData.language}
                        onChange={(e) => handleInputChange('language', e.target.value)}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      >
                        <option value="English">English</option>
                        <option value="Arabic">العربية</option>
                        <option value="French">Français</option>
                        <option value="Spanish">Español</option>
                      </select>
                    ) : (
                      <p className="text-white text-lg">{userData.language}</p>
                    )}
                  </div>

                  {/* Timezone */}
                  <div>
                    <label className="flex items-center gap-2 text-slate-400 mb-2">
                      <Clock className="w-4 h-4" />
                      Timezone
                    </label>
                    {isEditing ? (
                      <select
                        value={editedData.timezone}
                        onChange={(e) => handleInputChange('timezone', e.target.value)}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      >
                        <option value="GMT+2">GMT+2 (Cairo)</option>
                        <option value="GMT+0">GMT+0 (London)</option>
                        <option value="GMT-5">GMT-5 (New York)</option>
                        <option value="GMT+8">GMT+8 (Singapore)</option>
                      </select>
                    ) : (
                      <p className="text-white text-lg">{userData.timezone}</p>
                    )}
                  </div>

                  {/* Profile Visibility */}
                  <div>
                    <label className="flex items-center gap-2 text-slate-400 mb-2">
                      <Eye className="w-4 h-4" />
                      Profile Visibility
                    </label>
                    {isEditing ? (
                      <select
                        value={editedData.profileVisibility}
                        onChange={(e) => handleInputChange('profileVisibility', e.target.value)}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      >
                        <option value="public">Public</option>
                        <option value="friends">Friends Only</option>
                        <option value="private">Private</option>
                      </select>
                    ) : (
                      <p className="text-white text-lg capitalize">{userData.profileVisibility}</p>
                    )}
                  </div>
                </div>

                {/* Notification Settings */}
                <div className="space-y-4 mt-8 pt-6 border-t border-slate-800">
                  <h3 className="text-xl font-bold text-white">Notification Settings</h3>
                  
                  {/* Push Notifications */}
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Bell className="w-5 h-5 text-purple-500" />
                        <div>
                          <h4 className="text-white font-medium">Push Notifications</h4>
                          <p className="text-slate-400 text-sm">Receive notifications about your courses</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editedData.notifications}
                          onChange={(e) => handleInputChange('notifications', e.target.checked)}
                          className="sr-only peer"
                          disabled={!isEditing}
                        />
                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>
                  </div>

                  {/* Email Notifications */}
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-amber-500" />
                        <div>
                          <h4 className="text-white font-medium">Email Notifications</h4>
                          <p className="text-slate-400 text-sm">Get updates via email</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editedData.emailNotifications}
                          onChange={(e) => handleInputChange('emailNotifications', e.target.checked)}
                          className="sr-only peer"
                          disabled={!isEditing}
                        />
                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
