// Student ID: STU12345678
package com.example.campusnoticeboard

import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.widget.Button
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.google.firebase.auth.FirebaseAuth

/**
 * WelcomeActivity retrieves session details (Email & Role) from SharedPreferences ("UserSession").
 * Displays personalized welcome banner and provides navigation to NoticeActivity or Logout.
 * Logout clears SharedPreferences, signs out from FirebaseAuth, and navigates back to RegisterActivity.
 */
class WelcomeActivity : AppCompatActivity() {

    private lateinit var tvWelcomeEmail: TextView
    private lateinit var tvUserRole: TextView
    private lateinit var btnOpenNoticeBoard: Button
    private lateinit var btnLogout: Button
    private lateinit var tvStudentID: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_welcome)

        // Bind Views
        tvWelcomeEmail = findViewById(R.id.tvWelcomeEmail)
        tvUserRole = findViewById(R.id.tvUserRole)
        btnOpenNoticeBoard = findViewById(R.id.btnOpenNoticeBoard)
        btnLogout = findViewById(R.id.btnLogout)
        tvStudentID = findViewById(R.id.tvStudentID)

        // Retrieve stored user session from SharedPreferences
        val sharedPreferences = getSharedPreferences("UserSession", Context.MODE_PRIVATE)
        val email = sharedPreferences.getString("email", "User") ?: "User"
        val role = sharedPreferences.getString("role", "Student") ?: "Student"

        // Set Text Displays
        tvWelcomeEmail.text = "Welcome, $email"
        tvUserRole.text = "Role: $role"
        tvStudentID.text = "Student ID: STU12345678"

        // Open Notice Board Click
        btnOpenNoticeBoard.setOnClickListener {
            val intent = Intent(this, NoticeActivity::class.java)
            startActivity(intent)
        }

        // Logout Click
        btnLogout.setOnClickListener {
            performLogout()
        }
    }

    private fun performLogout() {
        // 1. Clear SharedPreferences
        val sharedPreferences = getSharedPreferences("UserSession", Context.MODE_PRIVATE)
        sharedPreferences.edit().clear().apply()

        // 2. Sign out from Firebase
        FirebaseAuth.getInstance().signOut()

        Toast.makeText(this, "Logged out successfully", Toast.LENGTH_SHORT).show()

        // 3. Navigate to RegisterActivity and clear task stack
        val intent = Intent(this, RegisterActivity::class.java)
        intent.flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK
        startActivity(intent)
        finish()
    }
}
