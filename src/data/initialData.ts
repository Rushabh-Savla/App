import { CampusNotice } from '../types/campus';

export const INITIAL_NOTICES: CampusNotice[] = [
  {
    id: 'notice_1',
    title: 'Mid-Semester Examination Schedule',
    description: 'The timetable for Mid-Semester examinations has been published on the student portal. Exams begin next Monday at 9:00 AM.',
    createdBy: 'dean_academics@college.edu',
    timestamp: Date.now() - 3600000 * 4, // 4 hours ago
  },
  {
    id: 'notice_2',
    title: 'Annual Tech Fest Registration Open',
    description: 'Registrations for HackCampus 2026 are now open. All staff and students are invited to submit project proposals before Friday.',
    createdBy: 'head_events@college.edu',
    timestamp: Date.now() - 3600000 * 24, // 1 day ago
  },
  {
    id: 'notice_3',
    title: 'Library Extended Working Hours',
    description: 'In view of upcoming exams, the central campus library will remain open until 11:00 PM on weekdays.',
    createdBy: 'librarian@college.edu',
    timestamp: Date.now() - 3600000 * 48, // 2 days ago
  }
];

export interface SourceFile {
  path: string;
  category: 'Kotlin' | 'XML' | 'Config' | 'Firebase';
  purpose: string;
  content: string;
}

export const PROJECT_SOURCE_FILES: SourceFile[] = [
  {
    path: 'app/src/main/java/com/example/campusnoticeboard/RegisterActivity.kt',
    category: 'Kotlin',
    purpose: 'Handles user registration, role selection, connectivity check, and saving user profile in Firebase Realtime DB',
    content: `// Student ID: STU12345678
package com.example.campusnoticeboard

import android.content.Intent
import android.os.Bundle
import android.widget.ArrayAdapter
import android.widget.Button
import android.widget.EditText
import android.widget.Spinner
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase

class RegisterActivity : AppCompatActivity() {

    private lateinit var etEmail: EditText
    private lateinit var etPassword: EditText
    private lateinit var spinnerRole: Spinner
    private lateinit var btnRegister: Button
    private lateinit var tvLoginLink: TextView
    private lateinit var tvStudentID: TextView

    private lateinit var firebaseAuth: FirebaseAuth
    private lateinit var firebaseDatabase: FirebaseDatabase

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_register)

        firebaseAuth = FirebaseAuth.getInstance()
        firebaseDatabase = FirebaseDatabase.getInstance()

        etEmail = findViewById(R.id.etRegisterEmail)
        etPassword = findViewById(R.id.etRegisterPassword)
        spinnerRole = findViewById(R.id.spinnerRole)
        btnRegister = findViewById(R.id.btnRegister)
        tvLoginLink = findViewById(R.id.tvLoginLink)
        tvStudentID = findViewById(R.id.tvStudentID)

        val roles = arrayOf("Staff", "Student")
        val adapter = ArrayAdapter(this, android.R.layout.simple_spinner_item, roles)
        adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item)
        spinnerRole.adapter = adapter

        tvStudentID.text = "Student ID: STU12345678"

        btnRegister.setOnClickListener { registerUser() }

        tvLoginLink.setOnClickListener {
            startActivity(Intent(this, LoginActivity::class.java))
            finish()
        }
    }

    private fun registerUser() {
        if (!NetworkUtils.isNetworkAvailable(this)) {
            Toast.makeText(this, "Please connect to the internet", Toast.LENGTH_SHORT).show()
            return
        }

        val email = etEmail.text.toString().trim()
        val password = etPassword.text.toString().trim()
        val role = spinnerRole.selectedItem.toString()

        if (email.isEmpty()) { etEmail.error = "Email cannot be empty"; return }
        if (password.isEmpty()) { etPassword.error = "Password cannot be empty"; return }

        firebaseAuth.createUserWithEmailAndPassword(email, password)
            .addOnCompleteListener(this) { task ->
                if (task.isSuccessful) {
                    val userId = firebaseAuth.currentUser?.uid ?: return@addOnCompleteListener
                    val userMap = hashMapOf("email" to email, "role" to role)
                    firebaseDatabase.getReference("users").child(userId).setValue(userMap)
                        .addOnCompleteListener {
                            Toast.makeText(this, "Account Created Successfully", Toast.LENGTH_SHORT).show()
                            startActivity(Intent(this, LoginActivity::class.java))
                            finish()
                        }
                } else {
                    Toast.makeText(this, "Failed: \${task.exception?.message}", Toast.LENGTH_LONG).show()
                }
            }
    }
}`
  },
  {
    path: 'app/src/main/java/com/example/campusnoticeboard/LoginActivity.kt',
    category: 'Kotlin',
    purpose: 'Authenticates user via Firebase Auth, retrieves user role from Realtime DB, and saves session in SharedPreferences',
    content: `// Student ID: STU12345678
package com.example.campusnoticeboard

import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.DataSnapshot
import com.google.firebase.database.DatabaseError
import com.google.firebase.database.FirebaseDatabase
import com.google.firebase.database.ValueEventListener

class LoginActivity : AppCompatActivity() {

    private lateinit var etEmail: EditText
    private lateinit var etPassword: EditText
    private lateinit var btnLogin: Button
    private lateinit var tvRegisterLink: TextView
    private lateinit var tvStudentID: TextView

    private lateinit var firebaseAuth: FirebaseAuth
    private lateinit var firebaseDatabase: FirebaseDatabase

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_login)

        firebaseAuth = FirebaseAuth.getInstance()
        firebaseDatabase = FirebaseDatabase.getInstance()

        etEmail = findViewById(R.id.etLoginEmail)
        etPassword = findViewById(R.id.etLoginPassword)
        btnLogin = findViewById(R.id.btnLogin)
        tvRegisterLink = findViewById(R.id.tvRegisterLink)
        tvStudentID = findViewById(R.id.tvStudentID)

        tvStudentID.text = "Student ID: STU12345678"

        btnLogin.setOnClickListener { loginUser() }
        tvRegisterLink.setOnClickListener {
            startActivity(Intent(this, RegisterActivity::class.java))
            finish()
        }
    }

    private fun loginUser() {
        if (!NetworkUtils.isNetworkAvailable(this)) {
            Toast.makeText(this, "Please connect to the internet", Toast.LENGTH_SHORT).show()
            return
        }

        val email = etEmail.text.toString().trim()
        val password = etPassword.text.toString().trim()

        if (email.isEmpty() || password.isEmpty()) {
            Toast.makeText(this, "Please enter email and password", Toast.LENGTH_SHORT).show()
            return
        }

        firebaseAuth.signInWithEmailAndPassword(email, password)
            .addOnCompleteListener(this) { task ->
                if (task.isSuccessful) {
                    val uid = firebaseAuth.currentUser?.uid ?: return@addOnCompleteListener
                    firebaseDatabase.getReference("users").child(uid)
                        .addListenerForSingleValueEvent(object : ValueEventListener {
                            override fun onDataChange(snapshot: DataSnapshot) {
                                val role = snapshot.child("role").getValue(String::class.java) ?: "Student"
                                val sp = getSharedPreferences("UserSession", Context.MODE_PRIVATE)
                                sp.edit().putString("email", email).putString("role", role).apply()
                                startActivity(Intent(this@LoginActivity, WelcomeActivity::class.java))
                                finish()
                            }
                            override fun onCancelled(error: DatabaseError) {}
                        })
                } else {
                    Toast.makeText(this, "Login failed: \${task.exception?.message}", Toast.LENGTH_SHORT).show()
                }
            }
    }
}`
  },
  {
    path: 'app/src/main/java/com/example/campusnoticeboard/WelcomeActivity.kt',
    category: 'Kotlin',
    purpose: 'Displays logged-in email and role from SharedPreferences. Provides Notice Board navigation and Logout handler',
    content: `// Student ID: STU12345678
package com.example.campusnoticeboard

import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.widget.Button
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import com.google.firebase.auth.FirebaseAuth

class WelcomeActivity : AppCompatActivity() {

    private lateinit var tvWelcomeEmail: TextView
    private lateinit var tvUserRole: TextView
    private lateinit var btnOpenNoticeBoard: Button
    private lateinit var btnLogout: Button
    private lateinit var tvStudentID: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_welcome)

        tvWelcomeEmail = findViewById(R.id.tvWelcomeEmail)
        tvUserRole = findViewById(R.id.tvUserRole)
        btnOpenNoticeBoard = findViewById(R.id.btnOpenNoticeBoard)
        btnLogout = findViewById(R.id.btnLogout)
        tvStudentID = findViewById(R.id.tvStudentID)

        val sp = getSharedPreferences("UserSession", Context.MODE_PRIVATE)
        val email = sp.getString("email", "User") ?: "User"
        val role = sp.getString("role", "Student") ?: "Student"

        tvWelcomeEmail.text = "Welcome, $email"
        tvUserRole.text = "Role: $role"
        tvStudentID.text = "Student ID: STU12345678"

        btnOpenNoticeBoard.setOnClickListener {
            startActivity(Intent(this, NoticeActivity::class.java))
        }

        btnLogout.setOnClickListener {
            sp.edit().clear().apply()
            FirebaseAuth.getInstance().signOut()
            val intent = Intent(this, RegisterActivity::class.java)
            intent.flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK
            startActivity(intent)
            finish()
        }
    }
}`
  },
  {
    path: 'app/src/main/java/com/example/campusnoticeboard/NoticeActivity.kt',
    category: 'Kotlin',
    purpose: 'Role-based notice board with publish controls for Staff, View-only for Students, and RecyclerView list update',
    content: `// Student ID: STU12345678
package com.example.campusnoticeboard

import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.view.View
import android.widget.*
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.google.firebase.database.*

class NoticeActivity : AppCompatActivity() {

    private lateinit var layoutPublishContainer: LinearLayout
    private lateinit var etNoticeTitle: EditText
    private lateinit var etNoticeDescription: EditText
    private lateinit var btnPublishNotice: Button
    private lateinit var rvNotices: RecyclerView
    private lateinit var tvStudentID: TextView

    private lateinit var noticeAdapter: NoticeAdapter
    private val noticeList = ArrayList<Notice>()
    private lateinit var firebaseDatabase: FirebaseDatabase

    private var currentUserEmail: String = ""
    private var currentUserRole: String = "Student"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_notice)

        firebaseDatabase = FirebaseDatabase.getInstance()

        layoutPublishContainer = findViewById(R.id.layoutPublishContainer)
        etNoticeTitle = findViewById(R.id.etNoticeTitle)
        etNoticeDescription = findViewById(R.id.etNoticeDescription)
        btnPublishNotice = findViewById(R.id.btnPublishNotice)
        rvNotices = findViewById(R.id.rvNotices)
        tvStudentID = findViewById(R.id.tvStudentID)

        tvStudentID.text = "Student ID: STU12345678"

        val sp = getSharedPreferences("UserSession", Context.MODE_PRIVATE)
        currentUserEmail = sp.getString("email", "User") ?: "User"
        currentUserRole = sp.getString("role", "Student") ?: "Student"

        // Role-Based Access Control
        if (currentUserRole.equals("Staff", ignoreCase = true)) {
            layoutPublishContainer.visibility = View.VISIBLE
        } else {
            layoutPublishContainer.visibility = View.GONE
        }

        rvNotices.layoutManager = LinearLayoutManager(this)
        noticeAdapter = NoticeAdapter(noticeList)
        rvNotices.adapter = noticeAdapter

        fetchNotices()

        btnPublishNotice.setOnClickListener { publishNotice() }

        startService(Intent(this, NoticeNotificationService::class.java))
    }

    private fun publishNotice() {
        if (!NetworkUtils.isNetworkAvailable(this)) {
            Toast.makeText(this, "Please connect to the internet", Toast.LENGTH_SHORT).show()
            return
        }

        val title = etNoticeTitle.text.toString().trim()
        val desc = etNoticeDescription.text.toString().trim()

        if (title.isEmpty() || desc.isEmpty()) return

        val ref = firebaseDatabase.getReference("notices").push()
        val map = hashMapOf(
            "id" to ref.key,
            "title" to title,
            "description" to desc,
            "createdBy" to currentUserEmail,
            "timestamp" to ServerValue.TIMESTAMP
        )

        ref.setValue(map).addOnCompleteListener {
            Toast.makeText(this, "Notice Published Successfully", Toast.LENGTH_SHORT).show()
            etNoticeTitle.text.clear()
            etNoticeDescription.text.clear()
        }
    }

    private fun fetchNotices() {
        firebaseDatabase.getReference("notices")
            .addValueEventListener(object : ValueEventListener {
                override fun onDataChange(snapshot: DataSnapshot) {
                    noticeList.clear()
                    for (child in snapshot.children) {
                        child.getValue(Notice::class.java)?.let { noticeList.add(it) }
                    }
                    noticeList.sortByDescending { it.timestamp ?: 0L }
                    noticeAdapter.updateNotices(noticeList)
                }
                override fun onCancelled(error: DatabaseError) {}
            })
    }
}`
  },
  {
    path: 'app/src/main/java/com/example/campusnoticeboard/NoticeNotificationService.kt',
    category: 'Kotlin',
    purpose: 'Android background Service that periodically displays notification reminders for new notice board updates',
    content: `// Student ID: STU12345678
package com.example.campusnoticeboard

import android.app.*
import android.content.Context
import android.content.Intent
import android.os.*
import androidx.core.app.NotificationCompat

class NoticeNotificationService : Service() {

    private val CHANNEL_ID = "campus_notice_channel"
    private val handler = Handler(Looper.getMainLooper())
    private val INTERVAL_MS: Long = 60000L // 1 minute interval for demo testing

    private val notificationRunnable = object : Runnable {
        override fun run() {
            sendCampusNotification()
            handler.postDelayed(this, INTERVAL_MS)
        }
    }

    override fun onCreate() {
        super.onCreate()
        createNotificationChannel()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        handler.removeCallbacks(notificationRunnable)
        handler.post(notificationRunnable)
        return START_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? = null

    private fun sendCampusNotification() {
        val intent = Intent(this, NoticeActivity::class.java)
        val pendingIntent = PendingIntent.getActivity(
            this, 0, intent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val notification = NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle("Campus Notice Board - STU12345678")
            .setContentText("Check the Campus Notice Board for new updates!")
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .setContentIntent(pendingIntent)
            .setAutoCancel(true)
            .build()

        (getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager).notify(1001, notification)
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID, "Campus Notice Updates", NotificationManager.IMPORTANCE_DEFAULT
            )
            (getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager).createNotificationChannel(channel)
        }
    }
}`
  },
  {
    path: 'app/src/main/res/layout/activity_register.xml',
    category: 'XML',
    purpose: 'XML Layout for RegisterActivity with Email, Password, Role Spinner, Register Button, and Student ID',
    content: `<!-- Student ID: STU12345678 -->
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="24dp"
    android:background="#F8FAFC">

    <TextView
        android:id="@+id/tvHeaderTitle"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Campus Notice Board"
        android:textSize="26sp"
        android:textStyle="bold"
        android:textColor="#1E293B" />

    <EditText
        android:id="@+id/etRegisterEmail"
        android:layout_width="match_parent"
        android:layout_height="50dp"
        android:hint="Email"
        android:inputType="textEmailAddress" />

    <EditText
        android:id="@+id/etRegisterPassword"
        android:layout_width="match_parent"
        android:layout_height="50dp"
        android:hint="Password"
        android:inputType="textPassword" />

    <Spinner
        android:id="@+id/spinnerRole"
        android:layout_width="match_parent"
        android:layout_height="50dp" />

    <Button
        android:id="@+id/btnRegister"
        android:layout_width="match_parent"
        android:layout_height="54dp"
        android:text="Register" />

    <TextView
        android:id="@+id/tvLoginLink"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Already have an account? Login" />

    <TextView
        android:id="@+id/tvStudentID"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Student ID: STU12345678" />

</LinearLayout>`
  },
  {
    path: 'app/src/main/AndroidManifest.xml',
    category: 'Config',
    purpose: 'Declares Android activities, service, and INTERNET, ACCESS_NETWORK_STATE, POST_NOTIFICATIONS permissions',
    content: `<!-- Student ID: STU12345678 -->
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.campusnoticeboard">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:theme="@style/Theme.CampusNoticeBoard">

        <activity android:name=".RegisterActivity" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <activity android:name=".LoginActivity" />
        <activity android:name=".WelcomeActivity" />
        <activity android:name=".NoticeActivity" />

        <service android:name=".NoticeNotificationService" android:enabled="true" android:exported="false" />

    </application>
</manifest>`
  }
];
