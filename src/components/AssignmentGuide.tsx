import React, { useState } from 'react';
import {
  CheckCircle,
  FileSpreadsheet,
  Database,
  Flame,
  ShieldCheck,
  Smartphone,
  Camera,
  Layers,
  Award,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';

interface AssignmentGuideProps {
  studentId: string;
}

export const AssignmentGuide: React.FC<AssignmentGuideProps> = ({ studentId }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'firebase' | 'testing' | 'screenshots'>('screenshots');
  const [copiedRule, setCopiedRule] = useState(false);

  const firebaseRuleText = `{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null",
        ".write": "auth != null && auth.uid === $uid"
      }
    },
    "notices": {
      ".read": "auth != null",
      ".write": "auth != null && root.child('users').child(auth.uid).child('role').val() === 'Staff'"
    }
  }
}`;

  const copyRules = () => {
    navigator.clipboard.writeText(firebaseRuleText);
    setCopiedRule(true);
    setTimeout(() => setCopiedRule(false), 2000);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-lg p-6 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-xl p-5 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-300 uppercase tracking-wider mb-1">
            <Award className="w-4 h-4" />
            Programming in Mobile Devices - Staff Graded Assignment 2
          </div>
          <h2 className="text-xl font-extrabold tracking-tight text-white">
            Campus Notice Board App Submission Guide
          </h2>
          <p className="text-xs text-blue-200 mt-1">
            Complete Native Android Assignment with Student ID: <span className="font-bold underline text-amber-300">{studentId}</span>
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('screenshots')}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'screenshots' ? 'bg-amber-400 text-slate-950 shadow-md' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Camera className="w-4 h-4" />
            Screenshot Guide
          </button>
          <button
            onClick={() => setActiveTab('firebase')}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'firebase' ? 'bg-blue-500 text-white shadow-md' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Flame className="w-4 h-4" />
            Firebase Setup
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-slate-200 text-xs font-bold gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('screenshots')}
          className={`pb-2.5 px-3 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
            activeTab === 'screenshots' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Camera className="w-4 h-4" />
          STAGE 8: Required Screenshots Checklist
        </button>

        <button
          onClick={() => setActiveTab('firebase')}
          className={`pb-2.5 px-3 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
            activeTab === 'firebase' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Flame className="w-4 h-4" />
          STAGE 5: Firebase & Google Services Setup
        </button>

        <button
          onClick={() => setActiveTab('testing')}
          className={`pb-2.5 px-3 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
            activeTab === 'testing' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          STAGE 7: Exact Testing Steps (TEST 1 - 10)
        </button>

        <button
          onClick={() => setActiveTab('architecture')}
          className={`pb-2.5 px-3 border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${
            activeTab === 'architecture' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          STAGE 1: Architecture & Flow
        </button>
      </div>

      {/* TAB 1: SCREENSHOT CHECKLIST */}
      {activeTab === 'screenshots' && (
        <div className="space-y-4 text-slate-700">
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs text-amber-900 leading-relaxed">
            <span className="font-bold">CRITICAL ASSIGNMENT REQUIREMENT:</span> Every screenshot MUST visibly display your Student ID (<span className="font-bold">{studentId}</span>). The Student ID has been placed as a visible TextView at the bottom of EVERY screen layout and inside the Android notification title.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Screenshot 1: RegisterActivity</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold text-[10px]">Q-A Deliverable</span>
              </div>
              <p className="text-slate-600">
                <strong className="text-slate-800">What to display:</strong> Register screen with Email, Password input, Role Spinner ("Staff" or "Student"), Register button, and Login link.
              </p>
              <div className="bg-white p-2.5 rounded border border-slate-200 text-slate-700 space-y-1">
                <div>✔️ <strong className="text-slate-900">Visible Student ID:</strong> Bottom center ("Student ID: {studentId}")</div>
                <div>✔️ <strong className="text-slate-900">Proves:</strong> Registration UI setup, Spinner role picker, and network check.</div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Screenshot 2: LoginActivity</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold text-[10px]">Q-A Deliverable</span>
              </div>
              <p className="text-slate-600">
                <strong className="text-slate-800">What to display:</strong> Login screen with Email input, Password input, and Login button.
              </p>
              <div className="bg-white p-2.5 rounded border border-slate-200 text-slate-700 space-y-1">
                <div>✔️ <strong className="text-slate-900">Visible Student ID:</strong> Bottom center ("Student ID: {studentId}")</div>
                <div>✔️ <strong className="text-slate-900">Proves:</strong> Firebase Authentication sign-in flow and credentials fields.</div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Screenshot 3: WelcomeActivity</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold text-[10px]">Q-A Deliverable</span>
              </div>
              <p className="text-slate-600">
                <strong className="text-slate-800">What to display:</strong> Welcome screen displaying "Welcome, staff@college.edu" and "Role: Staff", with "Open Notice Board" and "Logout" buttons.
              </p>
              <div className="bg-white p-2.5 rounded border border-slate-200 text-slate-700 space-y-1">
                <div>✔️ <strong className="text-slate-900">Visible Student ID:</strong> Bottom center ("Student ID: {studentId}")</div>
                <div>✔️ <strong className="text-slate-900">Proves:</strong> Session management with SharedPreferences persistence.</div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Screenshot 4: Notice Creation (Staff)</span>
                <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">Q-B Deliverable</span>
              </div>
              <p className="text-slate-600">
                <strong className="text-slate-800">What to display:</strong> NoticeActivity as Staff showing filled Notice Title ("Exam Schedule"), Description, and Publish Notice button.
              </p>
              <div className="bg-white p-2.5 rounded border border-slate-200 text-slate-700 space-y-1">
                <div>✔️ <strong className="text-slate-900">Visible Student ID:</strong> Bottom center ("Student ID: {studentId}")</div>
                <div>✔️ <strong className="text-slate-900">Proves:</strong> Role-based publish permission for Staff users.</div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Screenshot 5: Notices List (RecyclerView)</span>
                <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">Q-B Deliverable</span>
              </div>
              <p className="text-slate-600">
                <strong className="text-slate-800">What to display:</strong> Scrollable list of retrieved notices from Firebase Realtime Database showing Title, Description, Created By, and Formatted Timestamp.
              </p>
              <div className="bg-white p-2.5 rounded border border-slate-200 text-slate-700 space-y-1">
                <div>✔️ <strong className="text-slate-900">Visible Student ID:</strong> Bottom center ("Student ID: {studentId}")</div>
                <div>✔️ <strong className="text-slate-900">Proves:</strong> Firebase Realtime DB fetch & RecyclerView adapter integration.</div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Screenshot 6: Service Notification</span>
                <span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-bold text-[10px]">Q-B Deliverable</span>
              </div>
              <p className="text-slate-600">
                <strong className="text-slate-800">What to display:</strong> Android system notification shade showing Title "Campus Notice Board - {studentId}" and Message "Check the Campus Notice Board for new updates!".
              </p>
              <div className="bg-white p-2.5 rounded border border-slate-200 text-slate-700 space-y-1">
                <div>✔️ <strong className="text-slate-900">Visible Student ID:</strong> Inside Notification Title</div>
                <div>✔️ <strong className="text-slate-900">Proves:</strong> Background Android Service & Notification Channel.</div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 2: FIREBASE SETUP */}
      {activeTab === 'firebase' && (
        <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
          <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50">
            <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500" />
              Step-by-Step Firebase Console Instructions
            </h4>

            <ol className="list-decimal pl-5 space-y-2 font-medium">
              <li>
                Go to <a href="https://console.firebase.google.com" target="_blank" rel="noreferrer" className="text-blue-600 font-bold underline">Firebase Console</a> and click <strong>Add Project</strong>. Name it <code>Campus Notice Board</code>.
              </li>
              <li>
                Click <strong>Add Android App</strong> icon. Enter package name: <code className="bg-slate-200 px-1.5 py-0.5 rounded font-bold text-blue-700">com.example.campusnoticeboard</code>.
              </li>
              <li>
                Download <code>google-services.json</code> and place it inside your Android project root at:
                <div className="my-1 p-2 bg-slate-900 text-amber-300 font-mono rounded text-[11px]">
                  app/google-services.json
                </div>
              </li>
              <li>
                Enable Authentication:
                <br />
                Go to <strong>Firebase Console → Authentication → Sign-in method</strong>, select <strong>Email/Password</strong>, and click <strong>Enable</strong>.
              </li>
              <li>
                Create Realtime Database:
                <br />
                Go to <strong>Firebase Console → Realtime Database</strong>, click <strong>Create Database</strong>, select location, and start in Locked Mode or Test Mode.
              </li>
            </ol>
          </div>

          <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Firebase Realtime Database Security Rules
              </h4>
              <button
                onClick={copyRules}
                className="bg-slate-800 text-white px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1"
              >
                {copiedRule ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copiedRule ? 'Copied' : 'Copy Rules'}
              </button>
            </div>

            <p className="text-slate-600">
              Paste these rules into <strong>Firebase Console → Realtime Database → Rules</strong> tab:
            </p>

            <pre className="p-3 bg-slate-900 text-emerald-400 font-mono rounded-lg overflow-x-auto text-[11px]">
              {firebaseRuleText}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: TESTING STEPS */}
      {activeTab === 'testing' && (
        <div className="space-y-3 text-xs text-slate-700">
          <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg font-medium text-blue-900">
            Follow these 10 exact test cases to demonstrate all functional requirements to your evaluator:
          </div>

          <div className="space-y-2">
            {[
              { id: 'TEST 1', title: 'Staff Registration', desc: 'Register with email staff@college.edu, password password123, role "Staff". Verify toast "Account Created Successfully".' },
              { id: 'TEST 2', title: 'Staff Login', desc: 'Login with staff@college.edu. Verify role "Staff" is retrieved from Firebase and saved in SharedPreferences.' },
              { id: 'TEST 3', title: 'WelcomeActivity Display', desc: 'Verify "Welcome, staff@college.edu" and "Role: Staff" are displayed correctly.' },
              { id: 'TEST 4', title: 'Staff Notice Publishing', desc: 'Click "Open Notice Board", type Title "Mid-Term Exam Schedule", Description, and click "Publish Notice". Verify toast "Notice Published Successfully".' },
              { id: 'TEST 5', title: 'Realtime Database & RecyclerView Sync', desc: 'Verify published notice immediately appears at top of RecyclerView with title, description, creator email, and formatted timestamp.' },
              { id: 'TEST 6', title: 'Logout Flow', desc: 'Click Logout. Verify SharedPreferences are cleared, FirebaseAuth signs out, and app returns to RegisterActivity.' },
              { id: 'TEST 7', title: 'Student Registration & Login', desc: 'Register a new account student@college.edu with role "Student". Login with student credentials.' },
              { id: 'TEST 8', title: 'Verify Student Role Restriction', desc: 'Open Notice Board as Student. Verify Notice Title, Description fields, and Publish Notice button are HIDDEN/DISABLED.' },
              { id: 'TEST 9', title: 'Student View-Only Verification', desc: 'Verify Student can view all notices previously published by Staff in the RecyclerView.' },
              { id: 'TEST 10', title: 'Periodic Notification Service Verification', desc: 'Verify Android background Service triggers notification shade banner with message "Check the Campus Notice Board for new updates!".' },
            ].map(test => (
              <div key={test.id} className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-3">
                <span className="bg-blue-600 text-white px-2 py-0.5 rounded font-bold text-[10px] shrink-0">
                  {test.id}
                </span>
                <div>
                  <h5 className="font-bold text-slate-900 text-xs">{test.title}</h5>
                  <p className="text-slate-600 mt-0.5">{test.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ARCHITECTURE */}
      {activeTab === 'architecture' && (
        <div className="space-y-4 text-xs text-slate-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="border border-slate-200 p-4 rounded-xl bg-slate-50 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm">A. Application Activity Flow</h4>
              <p className="font-mono text-[11px] bg-white p-3 rounded border border-slate-200 text-blue-700 font-bold">
                RegisterActivity ➔ LoginActivity ➔ WelcomeActivity ➔ NoticeActivity
              </p>
              <ul className="list-disc pl-4 space-y-1 text-slate-600">
                <li>RegisterActivity: Register account + role (Staff/Student).</li>
                <li>LoginActivity: Authenticate + fetch role + save SharedPreferences.</li>
                <li>WelcomeActivity: Session welcome banner + Logout handler.</li>
                <li>NoticeActivity: Role-based view/publish + RecyclerView + Notification Service.</li>
              </ul>
            </div>

            <div className="border border-slate-200 p-4 rounded-xl bg-slate-50 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm">B. Firebase Realtime Database Schema</h4>
              <pre className="p-3 bg-slate-900 text-emerald-400 font-mono rounded text-[11px] overflow-x-auto">
{`users
  {uid}
    email: "staff@college.edu"
    role: "Staff"

notices
  {push_id}
    title: "Exam Schedule"
    description: "Semester exam details"
    createdBy: "staff@college.edu"
    timestamp: 1784880000000`}
              </pre>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
