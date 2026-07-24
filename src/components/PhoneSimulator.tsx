import React, { useState, useEffect } from 'react';
import {
  Wifi,
  WifiOff,
  Battery,
  Bell,
  Send,
  LogOut,
  ExternalLink,
  Shield,
  User,
  PlusCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Info
} from 'lucide-react';
import { CampusNotice, CurrentScreen, UserRole } from '../types/campus';

interface PhoneSimulatorProps {
  studentId: string;
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;
  notices: CampusNotice[];
  setNotices: React.Dispatch<React.SetStateAction<CampusNotice[]>>;
  activeScreen: CurrentScreen;
  setActiveScreen: (screen: CurrentScreen) => void;
  userEmail: string;
  setUserEmail: (email: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
}

export const PhoneSimulator: React.FC<PhoneSimulatorProps> = ({
  studentId,
  isOnline,
  setIsOnline,
  notices,
  setNotices,
  activeScreen,
  setActiveScreen,
  userEmail,
  setUserEmail,
  userRole,
  setUserRole,
}) => {

  // Form States
  const [regEmail, setRegEmail] = useState('staff@college.edu');
  const [regPassword, setRegPassword] = useState('password123');
  const [regRole, setRegRole] = useState<UserRole>('Staff');

  const [loginEmail, setLoginEmail] = useState('staff@college.edu');
  const [loginPassword, setLoginPassword] = useState('password123');

  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeDesc, setNoticeDesc] = useState('');

  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Notification Banner State
  const [showNotificationBanner, setShowNotificationBanner] = useState(false);

  // Toast trigger helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Periodic Notification Service Timer Simulation (60 sec or manual trigger)
  useEffect(() => {
    const timer = setInterval(() => {
      setShowNotificationBanner(true);
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Format timestamp
  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }) + ', ' + d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // ----------------------------------------------------
  // ACTION HANDLERS
  // ----------------------------------------------------

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline) {
      showToast('Please connect to the internet');
      return;
    }
    if (!regEmail.trim()) {
      showToast('Email cannot be empty');
      return;
    }
    if (!regPassword.trim()) {
      showToast('Password cannot be empty');
      return;
    }
    if (regPassword.length < 6) {
      showToast('Password must be at least 6 characters');
      return;
    }

    // Success simulation
    showToast('Account Created Successfully');
    setLoginEmail(regEmail);
    setActiveScreen('login');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline) {
      showToast('Please connect to the internet');
      return;
    }
    if (!loginEmail.trim() || !loginPassword.trim()) {
      showToast('Please enter both Email and Password');
      return;
    }

    // Determine role simulation
    const simulatedRole: UserRole = regEmail === loginEmail ? regRole : (loginEmail.includes('student') ? 'Student' : 'Staff');
    
    setUserEmail(loginEmail);
    setUserRole(simulatedRole);

    showToast('Login Successful');
    setActiveScreen('welcome');
  };

  const handleLogout = () => {
    setUserEmail('');
    setUserRole('Student');
    showToast('Logged out successfully');
    setActiveScreen('register');
  };

  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (userRole !== 'Staff') {
      showToast('Permission Denied: Only Staff can publish notices');
      return;
    }
    if (!isOnline) {
      showToast('Please connect to the internet');
      return;
    }
    if (!noticeTitle.trim()) {
      showToast('Title cannot be empty');
      return;
    }
    if (!noticeDesc.trim()) {
      showToast('Description cannot be empty');
      return;
    }

    const newNotice: CampusNotice = {
      id: 'notice_' + Date.now(),
      title: noticeTitle.trim(),
      description: noticeDesc.trim(),
      createdBy: userEmail || 'staff@college.edu',
      timestamp: Date.now(),
    };

    setNotices(prev => [newNotice, ...prev]);
    setNoticeTitle('');
    setNoticeDesc('');
    showToast('Notice Published Successfully');
  };

  return (
    <div className="flex flex-col items-center">
      {/* Top Phone Controls */}
      <div className="w-full max-w-sm mb-3 flex items-center justify-between bg-slate-800 text-slate-200 px-3 py-2 rounded-xl text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`px-2.5 py-1 rounded-lg font-medium flex items-center gap-1.5 transition-colors ${
              isOnline ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
            }`}
          >
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            {isOnline ? 'Online' : 'Offline'}
          </button>
        </div>

        <button
          onClick={() => setShowNotificationBanner(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-2.5 py-1 rounded-lg font-medium flex items-center gap-1 transition-colors"
          title="Test Service Notification"
        >
          <Bell className="w-3.5 h-3.5" />
          Test Service Notification
        </button>
      </div>

      {/* Android Device Shell Frame */}
      <div className="w-[360px] h-[720px] bg-slate-900 rounded-[44px] p-3.5 shadow-2xl border-4 border-slate-700 relative flex flex-col overflow-hidden">
        
        {/* Device Camera Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-blue-900/60"></div>
        </div>

        {/* Inner Screen Container */}
        <div className="w-full h-full bg-slate-50 rounded-[34px] overflow-hidden flex flex-col relative text-slate-800 pt-7">
          
          {/* Status Bar */}
          <div className="h-6 px-4 flex items-center justify-between text-[11px] font-semibold text-slate-600 bg-slate-100 border-b border-slate-200/80 z-20">
            <span>05:30 PM</span>
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <WifiOff className="w-3.5 h-3.5 text-rose-600" />
              )}
              <Battery className="w-4 h-4 text-slate-700" />
            </div>
          </div>

          {/* Android Service Notification Banner Simulation */}
          {showNotificationBanner && (
            <div className="absolute top-8 left-2 right-2 bg-slate-900 text-white p-3 rounded-2xl shadow-xl z-50 border border-slate-700 animate-in slide-in-from-top duration-300">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 text-white font-bold text-xs">
                    CNB
                  </div>
                  <div>
                    <div className="text-xs font-bold text-blue-400">
                      Campus Notice Board - {studentId}
                    </div>
                    <div className="text-xs text-slate-200 mt-0.5 font-medium">
                      Check the Campus Notice Board for new updates!
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowNotificationBanner(false)}
                  className="text-slate-400 hover:text-white text-xs font-bold px-1"
                >
                  ✕
                </button>
              </div>
              <button
                onClick={() => {
                  setShowNotificationBanner(false);
                  setActiveScreen('notice');
                }}
                className="mt-2 w-full text-center text-[11px] font-semibold text-blue-300 hover:underline pt-1 border-t border-slate-800"
              >
                Tap to open Notice Board →
              </button>
            </div>
          )}

          {/* Android Toast Notification Simulation */}
          {toastMessage && (
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-slate-800/95 text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg z-50 text-center max-w-[85%] backdrop-blur-sm border border-slate-700 animate-in fade-in slide-in-from-bottom duration-200">
              {toastMessage}
            </div>
          )}

          {/* Screen Content Area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col justify-between">
            
            {/* SCREEN 1: REGISTER ACTIVITY */}
            {activeScreen === 'register' && (
              <div className="flex flex-col h-full justify-between">
                <div className="space-y-4 pt-2">
                  <div className="text-center space-y-1 mb-6">
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                      Campus Notice Board
                    </h1>
                    <p className="text-xs text-slate-500 font-medium">
                      RegisterActivity Screen
                    </p>
                  </div>

                  <form onSubmit={handleRegister} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={e => setRegEmail(e.target.value)}
                        placeholder="user@college.edu"
                        className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Password
                      </label>
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={e => setRegPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                        className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Select Role (Spinner)
                      </label>
                      <select
                        value={regRole}
                        onChange={e => setRegRole(e.target.value as UserRole)}
                        className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
                      >
                        <option value="Staff">Staff</option>
                        <option value="Student">Student</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-lg shadow-sm transition-all active:scale-[0.98] mt-2"
                    >
                      Register
                    </button>
                  </form>

                  <div className="text-center pt-2">
                    <button
                      onClick={() => setActiveScreen('login')}
                      className="text-xs font-bold text-blue-600 hover:underline"
                    >
                      Already have an account? Login
                    </button>
                  </div>
                </div>

                {/* Visible Student ID Footer */}
                <div className="pt-4 pb-1 text-center border-t border-slate-200/80">
                  <span className="text-[11px] font-bold text-slate-500 bg-slate-200/70 px-3 py-1 rounded-full">
                    Student ID: {studentId}
                  </span>
                </div>
              </div>
            )}

            {/* SCREEN 2: LOGIN ACTIVITY */}
            {activeScreen === 'login' && (
              <div className="flex flex-col h-full justify-between">
                <div className="space-y-4 pt-2">
                  <div className="text-center space-y-1 mb-6">
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                      Campus Notice Board
                    </h1>
                    <p className="text-xs text-slate-500 font-medium">
                      LoginActivity Screen
                    </p>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={loginEmail}
                        onChange={e => setLoginEmail(e.target.value)}
                        placeholder="user@college.edu"
                        className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Password
                      </label>
                      <input
                        type="password"
                        required
                        value={loginPassword}
                        onChange={e => setLoginPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-lg shadow-sm transition-all active:scale-[0.98] mt-2"
                    >
                      Login
                    </button>
                  </form>

                  <div className="text-center pt-2">
                    <button
                      onClick={() => setActiveScreen('register')}
                      className="text-xs font-bold text-blue-600 hover:underline"
                    >
                      Don't have an account? Register
                    </button>
                  </div>
                </div>

                {/* Visible Student ID Footer */}
                <div className="pt-4 pb-1 text-center border-t border-slate-200/80">
                  <span className="text-[11px] font-bold text-slate-500 bg-slate-200/70 px-3 py-1 rounded-full">
                    Student ID: {studentId}
                  </span>
                </div>
              </div>
            )}

            {/* SCREEN 3: WELCOME ACTIVITY */}
            {activeScreen === 'welcome' && (
              <div className="flex flex-col h-full justify-between">
                <div className="my-auto text-center space-y-6 px-2">
                  <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <User className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                      Campus Notice Board
                    </h1>
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl space-y-1">
                      <p className="text-base font-bold text-blue-800 break-all">
                        Welcome, {userEmail || 'staff@college.edu'}
                      </p>
                      <p className="text-xs font-semibold text-blue-600">
                        Role: {userRole}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <button
                      onClick={() => setActiveScreen('notice')}
                      className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
                    >
                      Open Notice Board
                      <ExternalLink className="w-4 h-4" />
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full h-12 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-sm rounded-lg transition-all flex items-center justify-center gap-2 border border-rose-200"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>

                {/* Visible Student ID Footer */}
                <div className="pt-4 pb-1 text-center border-t border-slate-200/80">
                  <span className="text-[11px] font-bold text-slate-500 bg-slate-200/70 px-3 py-1 rounded-full">
                    Student ID: {studentId}
                  </span>
                </div>
              </div>
            )}

            {/* SCREEN 4: NOTICE ACTIVITY */}
            {activeScreen === 'notice' && (
              <div className="flex flex-col h-full justify-between">
                <div className="flex-1 overflow-y-auto space-y-3.5 pr-0.5">
                  
                  {/* Top Bar Navigation */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <h2 className="text-lg font-black text-slate-900 leading-tight">
                        Campus Notice Board
                      </h2>
                      <p className="text-[11px] text-blue-600 font-bold truncate max-w-[210px]">
                        {userEmail} ({userRole})
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveScreen('welcome')}
                      className="text-[11px] bg-slate-200 hover:bg-slate-300 font-bold text-slate-700 px-2.5 py-1 rounded-md"
                    >
                      Back
                    </button>
                  </div>

                  {/* ROLE-BASED ACCESS CONTROL UI */}
                  {userRole === 'Staff' ? (
                    /* Staff Publish Form */
                    <form onSubmit={handlePublishNotice} className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <PlusCircle className="w-3.5 h-3.5 text-blue-600" />
                        Publish New Notice (Staff Only)
                      </div>

                      <input
                        type="text"
                        value={noticeTitle}
                        onChange={e => setNoticeTitle(e.target.value)}
                        placeholder="Notice Title (e.g. Exam Schedule)"
                        className="w-full h-9 px-2.5 text-xs bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600 font-medium"
                      />

                      <textarea
                        rows={3}
                        value={noticeDesc}
                        onChange={e => setNoticeDesc(e.target.value)}
                        placeholder="Notice Description details..."
                        className="w-full p-2.5 text-xs bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600 font-medium resize-none"
                      />

                      <button
                        type="submit"
                        className="w-full h-9 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-md shadow-sm transition-all flex items-center justify-center gap-1.5"
                      >
                        <Send className="w-3 h-3" />
                        Publish Notice
                      </button>
                    </form>
                  ) : (
                    /* Student Restricted Banner */
                    <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-amber-800 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                        <Shield className="w-3.5 h-3.5 text-amber-600" />
                        Student View-Only Mode
                      </div>
                      <p className="text-[11px] font-medium leading-relaxed">
                        Publishing controls are hidden. Students can view all published notices, but cannot publish new notices.
                      </p>
                    </div>
                  )}

                  {/* Notices RecyclerView List */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 px-0.5">
                      <span>Recent Notices ({notices.length})</span>
                      <span className="text-[10px] text-slate-500 font-normal">Newest First</span>
                    </div>

                    <div className="space-y-2.5">
                      {notices.map(notice => (
                        <div
                          key={notice.id}
                          className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-sm space-y-1.5 hover:border-blue-200 transition-colors"
                        >
                          <h3 className="text-xs font-bold text-slate-900 leading-snug">
                            {notice.title}
                          </h3>
                          <p className="text-[11px] text-slate-600 leading-normal font-normal">
                            {notice.description}
                          </p>
                          <div className="flex items-center justify-between pt-1 text-[10px] text-slate-500 border-t border-slate-100">
                            <span className="font-semibold text-blue-600 truncate max-w-[170px]">
                              By: {notice.createdBy}
                            </span>
                            <span className="flex items-center gap-0.5 text-slate-400 font-medium">
                              <Clock className="w-2.5 h-2.5" />
                              {formatTime(notice.timestamp)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Visible Student ID Footer */}
                <div className="pt-2 pb-1 text-center border-t border-slate-200/80 bg-slate-50 shrink-0">
                  <span className="text-[11px] font-bold text-slate-500 bg-slate-200/70 px-3 py-1 rounded-full">
                    Student ID: {studentId}
                  </span>
                </div>
              </div>
            )}

          </div>

          {/* Android Navigation Bar */}
          <div className="h-9 bg-slate-900 border-t border-slate-800 flex items-center justify-around text-slate-400">
            <button
              onClick={() => {
                if (activeScreen === 'notice') setActiveScreen('welcome');
                else if (activeScreen === 'welcome') setActiveScreen('login');
                else if (activeScreen === 'login') setActiveScreen('register');
              }}
              className="text-xs hover:text-white"
              title="Back Button"
            >
              ◀
            </button>
            <button
              onClick={() => setActiveScreen('welcome')}
              className="w-3.5 h-3.5 rounded-full border-2 border-slate-400 hover:border-white"
              title="Home Button"
            ></button>
            <button
              onClick={() => showToast('Activity Stack Active')}
              className="w-3 h-3 border-2 border-slate-400 rounded-sm hover:border-white"
              title="Recents Button"
            ></button>
          </div>

        </div>
      </div>
    </div>
  );
};
