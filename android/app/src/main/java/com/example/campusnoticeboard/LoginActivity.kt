// Student ID: STU12345678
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

/**
 * LoginActivity authenticates the user with Firebase Auth.
 * Upon successful authentication, it fetches the user's assigned Role (Staff or Student)
 * from Firebase Realtime Database and saves both Email and Role in SharedPreferences ("UserSession").
 */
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

        // Initialize Firebase
        firebaseAuth = FirebaseAuth.getInstance()
        firebaseDatabase = FirebaseDatabase.getInstance()

        // Bind Views
        etEmail = findViewById(R.id.etLoginEmail)
        etPassword = findViewById(R.id.etLoginPassword)
        btnLogin = findViewById(R.id.btnLogin)
        tvRegisterLink = findViewById(R.id.tvRegisterLink)
        tvStudentID = findViewById(R.id.tvStudentID)

        // Display Student ID
        tvStudentID.text = "Student ID: STU12345678"

        btnLogin.setOnClickListener {
            loginUser()
        }

        tvRegisterLink.setOnClickListener {
            val intent = Intent(this, RegisterActivity::class.java)
            startActivity(intent)
            finish()
        }
    }

    private fun loginUser() {
        // 1. Check network connectivity
        if (!NetworkUtils.isNetworkAvailable(this)) {
            Toast.makeText(this, "Please connect to the internet", Toast.LENGTH_SHORT).show()
            return
        }

        val email = etEmail.text.toString().trim()
        val password = etPassword.text.toString().trim()

        // 2. Validate input fields
        if (email.isEmpty()) {
            etEmail.error = "Email cannot be empty"
            etEmail.requestFocus()
            return
        }

        if (password.isEmpty()) {
            etPassword.error = "Password cannot be empty"
            etPassword.requestFocus()
            return
        }

        btnLogin.isEnabled = false

        // 3. Authenticate with Firebase Authentication
        firebaseAuth.signInWithEmailAndPassword(email, password)
            .addOnCompleteListener(this) { task ->
                if (task.isSuccessful) {
                    val userId = firebaseAuth.currentUser?.uid
                    if (userId != null) {
                        // 4. Retrieve role from Firebase Realtime Database
                        fetchUserRoleAndProceed(userId, email)
                    } else {
                        btnLogin.isEnabled = true
                        Toast.makeText(this, "Authentication error", Toast.LENGTH_SHORT).show()
                    }
                } else {
                    btnLogin.isEnabled = true
                    Toast.makeText(
                        this,
                        "Login failed: ${task.exception?.message}",
                        Toast.LENGTH_LONG
                    ).show()
                }
            }
    }

    private fun fetchUserRoleAndProceed(userId: String, email: String) {
        val userRef = firebaseDatabase.getReference("users").child(userId)

        userRef.addListenerForSingleValueEvent(object : ValueEventListener {
            override fun onDataChange(snapshot: DataSnapshot) {
                btnLogin.isEnabled = true
                var role = snapshot.child("role").getValue(String::class.java)
                if (role.isNullOrEmpty()) {
                    role = "Student" // Fallback default
                }

                // 5. Save Email and Role in SharedPreferences ("UserSession")
                val sharedPreferences =
                    getSharedPreferences("UserSession", Context.MODE_PRIVATE)
                val editor = sharedPreferences.edit()
                editor.putString("email", email)
                editor.putString("role", role)
                editor.apply()

                Toast.makeText(this@LoginActivity, "Login Successful", Toast.LENGTH_SHORT).show()

                // 6. Navigate to WelcomeActivity
                val intent = Intent(this@LoginActivity, WelcomeActivity::class.java)
                startActivity(intent)
                finish()
            }

            override fun onCancelled(error: DatabaseError) {
                btnLogin.isEnabled = true
                Toast.makeText(
                    this@LoginActivity,
                    "Database Error: ${error.message}",
                    Toast.LENGTH_SHORT
                ).show()
            }
        })
    }
}
