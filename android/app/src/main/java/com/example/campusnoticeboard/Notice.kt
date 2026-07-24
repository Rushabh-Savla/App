// Student ID: STU12345678
package com.example.campusnoticeboard

import com.google.firebase.database.IgnoreExtraProperties

/**
 * Data model representing a Campus Notice.
 * Includes title, description, createdBy email, and timestamp.
 */
@IgnoreExtraProperties
data class Notice(
    var id: String? = "",
    var title: String? = "",
    var description: String? = "",
    var createdBy: String? = "",
    var timestamp: Long? = 0L
)
