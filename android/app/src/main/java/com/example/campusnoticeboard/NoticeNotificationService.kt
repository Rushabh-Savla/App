// Student ID: STU12345678
package com.example.campusnoticeboard

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import androidx.core.app.NotificationCompat

/**
 * Android Background Service that periodically posts notifications to remind users
 * to check the Campus Notice Board for updates.
 *
 * Requirements Met:
 * - Notification Message: "Check the Campus Notice Board for new updates!"
 * - Notification Title: "Campus Notice Board - STU12345678"
 * - Channel Name: "Campus Notice Updates"
 * - Periodic execution every 60,000 ms (1 minute) for testing demonstration.
 */
class NoticeNotificationService : Service() {

    private val CHANNEL_ID = "campus_notice_channel"
    private val CHANNEL_NAME = "Campus Notice Updates"
    private val NOTIFICATION_ID = 1001

    // Handler and Runnable for periodic timer (60 seconds interval)
    private val handler = Handler(Looper.getMainLooper())
    
    // Test interval set to 60,000 milliseconds (1 minute) for quick screenshot testing
    // To change interval, modify INTERVAL_MS value below:
    private val INTERVAL_MS: Long = 60000L

    private val notificationRunnable = object : Runnable {
        override fun run() {
            sendCampusNotification()
            // Schedule next trigger after interval
            handler.postDelayed(this, INTERVAL_MS)
        }
    }

    override fun onCreate() {
        super.onCreate()
        createNotificationChannel()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        // Start periodic notifications
        handler.removeCallbacks(notificationRunnable)
        handler.post(notificationRunnable)
        return START_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? {
        return null
    }

    override fun onDestroy() {
        super.onDestroy()
        handler.removeCallbacks(notificationRunnable)
    }

    /**
     * Constructs and displays the required system notification.
     */
    private fun sendCampusNotification() {
        val notificationManager =
            getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        // PendingIntent to open NoticeActivity when notification is tapped
        val intent = Intent(this, NoticeActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK
        }
        val pendingIntent = PendingIntent.getActivity(
            this,
            0,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        // Title contains Student ID for screenshot submission requirement
        val notificationTitle = "Campus Notice Board - STU12345678"
        // Required exact notification body message
        val notificationMessage = "Check the Campus Notice Board for new updates!"

        val notification = NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle(notificationTitle)
            .setContentText(notificationMessage)
            .setStyle(NotificationCompat.BigTextStyle().bigText(notificationMessage))
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .setContentIntent(pendingIntent)
            .setAutoCancel(true)
            .build()

        notificationManager.notify(NOTIFICATION_ID, notification)
    }

    /**
     * Creates Notification Channel for Android 8.0 (API Level 26) and above.
     */
    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                CHANNEL_NAME,
                NotificationManager.IMPORTANCE_DEFAULT
            ).apply {
                description = "Periodic reminders for new campus notice board updates"
            }
            val notificationManager =
                getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            notificationManager.createNotificationChannel(channel)
        }
    }
}
