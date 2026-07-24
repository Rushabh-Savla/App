// Student ID: STU12345678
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

/**
 * RegisterActivity handles user account creation.
 * Allows user to enter Email, Password, and select Role (Staff or Student).
 * Stores role and email profile in Firebase Realtime Database under users/{uid}.
 */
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

        // Initialize Firebase instances
        firebaseAuth = FirebaseAuth.getInstance()
        firebaseDatabase = FirebaseDatabase.getInstance()

        // Bind UI Components
        etEmail = findViewById(R.id.etRegisterEmail)
        etPassword = findViewById(R.id.etRegisterPassword)
        spinnerRole = findViewById(R.id.spinnerRole)
        btnRegister = findViewById(R.id.btnRegister)
        tvLoginLink = findViewById(R.id.tvLoginLink)
        tvStudentID = findViewById(R.id.tvStudentID)

        // Setup Spinner for Role Selection (Staff / Student)
        val roles = arrayOf("Staff", "Student")
        val adapter = ArrayAdapter(this, android.R.layout.simple_spinner_item, roles)
        adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item)
        spinnerRole.adapter = adapter

        // Display Student ID
        tvStudentID.text = "Student ID: STU12345678"

        // Handle Register Button Click
        btnRegister.setOnClickListener {
            registerUser()
        }

        // Handle Link to LoginActivity
        tvLoginLink.setOnClickListener {
            val intent = Intent(this, LoginActivity::class.java)
            startActivity(intent)
            finish()
        }
    }

    private fun registerUser() {
        // Step 1: Network connectivity check
        if (!NetworkUtils.isNetworkAvailable(this)) {
            Toast.makeText(this, "Please connect to the internet", Toast.LENGTH_SHORT).show()
            return
        }

        val email = etEmail.text.toString().trim()
        val password = etPassword.text.toString().trim()
        val role = spinnerRole.selectedItem.toString()

        // Step 2: Input validation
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

        if (password.length < 6) {
            etPassword.error = "Password must be at least 6 characters"
            etPassword.requestFocus()
            return
        }

        // Step 3: Firebase Authentication registration
        btnRegister.isEnabled = false
        firebaseAuth.createUserWithEmailAndPassword(email, password)
            .addOnCompleteListener(this) { task ->
                btnRegister.isEnabled = true
                if (task.isSuccessful) {
                    val userId = firebaseAuth.currentUser?.uid
                    if (userId != null) {
                        // Step 4: Save role and email in Firebase Realtime Database
                        val userMap = HashMap<String, String>()
                        userMap["email"] = email
                        userMap["role"] = role

                        val userRef = firebaseDatabase.getReference("users").child(userId)
                        userRef.setValue(userMap).addOnCompleteListener { dbTask ->
                            if (dbTask.isSuccessful) {
                                // Step 5: Success Toast and navigate to LoginActivity
                                Toast.makeText(
                                    this,
                                    "Account Created Successfully",
                                    Toast.LENGTH_SHORT
                                ).show()

                                val intent = Intent(this, LoginActivity::class.java)
                                startActivity(intent)
                                finish()
                            } else {
                                Toast.makeText(
                                    this,
                                    "Failed to store profile: ${dbTask.exception?.message}",
                                    Toast.LENGTH_SHORT
                                ).show()
                            }
                        }
                    }
                } else {
                    Toast.makeText(
                        this,
                        "Registration failed: ${task.exception?.message}",
                        Toast.LENGTH_LONG
                    ).show()
                }
            }
    }
}
