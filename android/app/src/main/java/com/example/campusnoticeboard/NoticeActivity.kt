// Student ID: STU12345678
package com.example.campusnoticeboard

import android.Manifest
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import android.view.View
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.google.firebase.database.DataSnapshot
import com.google.firebase.database.DatabaseError
import com.google.firebase.database.FirebaseDatabase
import com.google.firebase.database.ServerValue
import com.google.firebase.database.ValueEventListener

/**
 * NoticeActivity displays campus notices in a RecyclerView.
 * Role-Based Access Control:
 * - Staff: Can enter Notice Title, Description, and click Publish Notice.
 * - Student: Publish fields and button are hidden/disabled (View Only mode).
 * Starts background NoticeNotificationService for periodic update reminders.
 */
class NoticeActivity : AppCompatActivity() {

    private lateinit var layoutPublishContainer: LinearLayout
    private lateinit var etNoticeTitle: EditText
    private lateinit var etNoticeDescription: EditText
    private lateinit var btnPublishNotice: Button
    private lateinit var rvNotices: RecyclerView
    private lateinit var tvStudentID: TextView
    private lateinit var tvRoleBadge: TextView

    private lateinit var noticeAdapter: NoticeAdapter
    private val noticeList = ArrayList<Notice>()

    private lateinit var firebaseDatabase: FirebaseDatabase

    private var currentUserEmail: String = ""
    private var currentUserRole: String = "Student"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_notice)

        firebaseDatabase = FirebaseDatabase.getInstance()

        // Bind Views
        layoutPublishContainer = findViewById(R.id.layoutPublishContainer)
        etNoticeTitle = findViewById(R.id.etNoticeTitle)
        etNoticeDescription = findViewById(R.id.etNoticeDescription)
        btnPublishNotice = findViewById(R.id.btnPublishNotice)
        rvNotices = findViewById(R.id.rvNotices)
        tvStudentID = findViewById(R.id.tvStudentID)
        tvRoleBadge = findViewById(R.id.tvRoleBadge)

        // Set Student ID
        tvStudentID.text = "Student ID: STU12345678"

        // Retrieve User Session from SharedPreferences
        val sharedPreferences = getSharedPreferences("UserSession", Context.MODE_PRIVATE)
        currentUserEmail = sharedPreferences.getString("email", "Staff User") ?: "Staff User"
        currentUserRole = sharedPreferences.getString("role", "Student") ?: "Student"

        tvRoleBadge.text = "Logged in as: $currentUserEmail ($currentUserRole)"

        // Implement Role-Based Access Control
        setupRoleAccess()

        // Setup RecyclerView
        rvNotices.layoutManager = LinearLayoutManager(this)
        noticeAdapter = NoticeAdapter(noticeList)
        rvNotices.adapter = noticeAdapter

        // Fetch Notices from Firebase Realtime Database
        fetchNotices()

        // Handle Publish Notice Button Click
        btnPublishNotice.setOnClickListener {
            publishNotice()
        }

        // Start Periodic Notification Service
        checkNotificationPermissionAndStartService()
    }

    /**
     * Role-Based Access Control:
     * Staff -> Shows publish input fields & button.
     * Student -> Hides publish input fields & button completely (VIEW ONLY).
     */
    private fun setupRoleAccess() {
        if (currentUserRole.equals("Staff", ignoreCase = true)) {
            layoutPublishContainer.visibility = View.VISIBLE
            btnPublishNotice.visibility = View.VISIBLE
            etNoticeTitle.isEnabled = true
            etNoticeDescription.isEnabled = true
        } else {
            // Student User: View-only mode
            layoutPublishContainer.visibility = View.GONE
            btnPublishNotice.visibility = View.GONE
            etNoticeTitle.isEnabled = false
            etNoticeDescription.isEnabled = false
        }
    }

    private fun publishNotice() {
        // Logical Role Guard
        if (!currentUserRole.equals("Staff", ignoreCase = true)) {
            Toast.makeText(this, "Permission Denied: Only Staff can publish notices", Toast.LENGTH_SHORT).show()
            return
        }

        // 1. Check network connectivity
        if (!NetworkUtils.isNetworkAvailable(this)) {
            Toast.makeText(this, "Please connect to the internet", Toast.LENGTH_SHORT).show()
            return
        }

        val title = etNoticeTitle.text.toString().trim()
        val description = etNoticeDescription.text.toString().trim()

        // 2. Input validation
        if (title.isEmpty()) {
            etNoticeTitle.error = "Title cannot be empty"
            etNoticeTitle.requestFocus()
            return
        }

        if (description.isEmpty()) {
            etNoticeDescription.error = "Description cannot be empty"
            etNoticeDescription.requestFocus()
            return
        }

        btnPublishNotice.isEnabled = false

        // 3. Save to Firebase Realtime Database
        val noticesRef = firebaseDatabase.getReference("notices")
        val noticeId = noticesRef.push().key ?: System.currentTimeMillis().toString()

        val noticeMap = HashMap<String, Any>()
        noticeMap["id"] = noticeId
        noticeMap["title"] = title
        noticeMap["description"] = description
        noticeMap["createdBy"] = currentUserEmail
        noticeMap["timestamp"] = ServerValue.TIMESTAMP // Firebase Server Timestamp

        noticesRef.child(noticeId).setValue(noticeMap).addOnCompleteListener { task ->
            btnPublishNotice.isEnabled = true
            if (task.isSuccessful) {
                Toast.makeText(this, "Notice Published Successfully", Toast.LENGTH_SHORT).show()
                etNoticeTitle.text.clear()
                etNoticeDescription.text.clear()
            } else {
                Toast.makeText(
                    this,
                    "Failed to publish notice: ${task.exception?.message}",
                    Toast.LENGTH_LONG
                ).show()
            }
        }
    }

    /**
     * Listens to Firebase Realtime Database "notices" node.
     * Orders notices in reverse chronological order (newest first).
     */
    private fun fetchNotices() {
        val noticesRef = firebaseDatabase.getReference("notices")

        noticesRef.addValueEventListener(object : ValueEventListener {
            override fun onDataChange(snapshot: DataSnapshot) {
                noticeList.clear()
                for (noticeSnapshot in snapshot.children) {
                    val notice = noticeSnapshot.getValue(Notice::class.java)
                    if (notice != null) {
                        notice.id = noticeSnapshot.key
                        noticeList.add(notice)
                    }
                }
                // Sort newest notices first
                noticeList.sortByDescending { it.timestamp ?: 0L }
                noticeAdapter.updateNotices(noticeList)
            }

            override fun onCancelled(error: DatabaseError) {
                Toast.makeText(
                    this@NoticeActivity,
                    "Failed to load notices: ${error.message}",
                    Toast.LENGTH_SHORT
                ).show()
            }
        })
    }

    /**
     * Handles Android 13+ runtime POST_NOTIFICATIONS permission request
     * and starts NoticeNotificationService.
     */
    private fun checkNotificationPermissionAndStartService() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(
                    this,
                    Manifest.permission.POST_NOTIFICATIONS
                ) != PackageManager.PERMISSION_GRANTED
            ) {
                ActivityCompat.requestPermissions(
                    this,
                    arrayOf(Manifest.permission.POST_NOTIFICATIONS),
                    101
                )
            } else {
                startNoticeService()
            }
        } else {
            startNoticeService()
        }
    }

    private fun startNoticeService() {
        val serviceIntent = Intent(this, NoticeNotificationService::class.java)
        startService(serviceIntent)
    }

    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == 101 && grantResults.isNotEmpty() && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
            startNoticeService()
        }
    }
}
