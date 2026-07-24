import React, { useState } from 'react';
import {
  Smartphone,
  FileCode2,
  BookOpen,
  Award,
  CheckCircle2,
  Sparkles,
  Layers,
  Download,
  Info
} from 'lucide-react';
import { PhoneSimulator } from './components/PhoneSimulator';
import { CodeViewer } from './components/CodeViewer';
import { AssignmentGuide } from './components/AssignmentGuide';
import { CampusNotice, CurrentScreen, UserRole } from './types/campus';
import { INITIAL_NOTICES } from './data/initialData';

export default function App() {
  const [studentId, setStudentId] = useState('STU12345678');
  const [activeMainTab, setActiveMainTab] = useState<'simulator' | 'code' | 'guide'>('simulator');

  // Shared Simulator States
  const [isOnline, setIsOnline] = useState(true);
  const [notices, setNotices] = useState<CampusNotice[]>(INITIAL_NOTICES);
  const [activeScreen, setActiveScreen] = useState<CurrentScreen>('register');
  const [userEmail, setUserEmail] = useState('staff@college.edu');
  const [userRole, setUserRole] = useState<UserRole>('Staff');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white flex flex-col">
      
      {/* Top Application Navigation Bar */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-extrabold shadow-md shadow-blue-900/40">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-base tracking-tight text-white">
                  Campus Notice Board
                </h1>
                <span className="bg-blue-950 text-blue-400 border border-blue-800/80 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Native Android Assignment
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Kotlin • XML Layouts • Firebase Auth & Realtime DB • SharedPreferences • Service
              </p>
            </div>
          </div>

          {/* Student ID Customizable Input */}
          <div className="flex items-center gap-3 bg-slate-800/90 border border-slate-700/80 px-3 py-1.5 rounded-xl text-xs">
            <label className="font-bold text-amber-400 text-xs shrink-0 flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              Student ID:
            </label>
            <input
              type="text"
              value={studentId}
              onChange={e => setStudentId(e.target.value)}
              placeholder="e.g. STU12345678"
              className="bg-slate-900 text-white font-mono font-bold text-xs px-2.5 py-1 rounded-lg border border-slate-700 focus:outline-none focus:border-amber-400 w-32 text-center"
            />
          </div>

        </div>

        {/* Navigation Tabs Bar */}
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 border-t border-slate-800/80 pt-1">
          <button
            onClick={() => setActiveMainTab('simulator')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-2 border-t-2 ${
              activeMainTab === 'simulator'
                ? 'bg-slate-950 text-blue-400 border-blue-500 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/60'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            Interactive Phone Simulator & Testing
          </button>

          <button
            onClick={() => setActiveMainTab('code')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-2 border-t-2 ${
              activeMainTab === 'code'
                ? 'bg-slate-950 text-blue-400 border-blue-500 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/60'
            }`}
          >
            <FileCode2 className="w-4 h-4" />
            Native Android Source Code Explorer (15+ Files)
          </button>

          <button
            onClick={() => setActiveMainTab('guide')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-2 border-t-2 ${
              activeMainTab === 'guide'
                ? 'bg-slate-950 text-amber-400 border-amber-500 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/60'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Assignment Submission & Screenshot Guide
          </button>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        
        {/* TAB 1: PHONE SIMULATOR & TESTING */}
        {activeMainTab === 'simulator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Phone Simulator Left Column */}
            <div className="lg:col-span-5 flex justify-center">
              <PhoneSimulator
                studentId={studentId}
                isOnline={isOnline}
                setIsOnline={setIsOnline}
                notices={notices}
                setNotices={setNotices}
                activeScreen={activeScreen}
                setActiveScreen={setActiveScreen}
                userEmail={userEmail}
                setUserEmail={setUserEmail}
                userRole={userRole}
                setUserRole={setUserRole}
              />
            </div>

            {/* Quick Testing Controls & Overview Right Column */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Quick Screen Switcher */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    Quick Activity Screen Switcher
                  </h3>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Current: <strong className="text-blue-400 capitalize">{activeScreen}Activity</strong>
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    onClick={() => setActiveScreen('register')}
                    className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all ${
                      activeScreen === 'register'
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    1. RegisterActivity
                  </button>

                  <button
                    onClick={() => setActiveScreen('login')}
                    className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all ${
                      activeScreen === 'login'
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    2. LoginActivity
                  </button>

                  <button
                    onClick={() => setActiveScreen('welcome')}
                    className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all ${
                      activeScreen === 'welcome'
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    3. WelcomeActivity
                  </button>

                  <button
                    onClick={() => setActiveScreen('notice')}
                    className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all ${
                      activeScreen === 'notice'
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    4. NoticeActivity
                  </button>
                </div>
              </div>

              {/* Role Toggle Switcher */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-400" />
                  Role-Based Access Control Tester
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setUserRole('Staff');
                      setUserEmail('staff@college.edu');
                      setActiveScreen('notice');
                    }}
                    className={`p-3 rounded-xl border text-left text-xs transition-all ${
                      userRole === 'Staff'
                        ? 'bg-blue-950/80 border-blue-500 text-blue-200'
                        : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <div className="font-bold text-white text-xs mb-0.5">Staff Role (Publish + View)</div>
                    <div className="text-[11px] text-slate-400">Can input Title, Description, and click Publish Notice.</div>
                  </button>

                  <button
                    onClick={() => {
                      setUserRole('Student');
                      setUserEmail('student@college.edu');
                      setActiveScreen('notice');
                    }}
                    className={`p-3 rounded-xl border text-left text-xs transition-all ${
                      userRole === 'Student'
                        ? 'bg-amber-950/80 border-amber-500 text-amber-200'
                        : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <div className="font-bold text-white text-xs mb-0.5">Student Role (View Only)</div>
                    <div className="text-[11px] text-slate-400">Publish form fields and button are hidden. View only.</div>
                  </button>
                </div>
              </div>

              {/* Requirements Checklist */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Requirements Compliance Summary
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>Firebase Auth & Realtime DB</span>
                  </div>
                  <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>SharedPreferences ("UserSession")</span>
                  </div>
                  <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>Network Connectivity Manager</span>
                  </div>
                  <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>Role-Based Access Control</span>
                  </div>
                  <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>RecyclerView + Custom Adapter</span>
                  </div>
                  <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>Android Service + Notifications</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: CODE EXPLORER */}
        {activeMainTab === 'code' && (
          <CodeViewer studentId={studentId} />
        )}

        {/* TAB 3: ASSIGNMENT GUIDE */}
        {activeMainTab === 'guide' && (
          <AssignmentGuide studentId={studentId} />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-4 px-6 text-center text-xs text-slate-500">
        <p>
          Campus Notice Board Native Android Application Project • Student ID: <strong className="text-slate-300">{studentId}</strong>
        </p>
      </footer>

    </div>
  );
}
