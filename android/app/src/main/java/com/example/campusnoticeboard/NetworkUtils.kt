// Student ID: STU12345678
package com.example.campusnoticeboard

import android.content.Context
import android.net.ConnectivityManager
import android.net.NetworkCapabilities

/**
 * Utility helper class for network connectivity verification.
 * Checks active internet connections using modern NetworkCapabilities API.
 */
object NetworkUtils {

    /**
     * Checks whether the device has an active internet connection.
     * @param context Application context
     * @return true if network is connected with Internet capability, false otherwise
     */
    fun isNetworkAvailable(context: Context): Boolean {
        val connectivityManager =
            context.getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager

        val activeNetwork = connectivityManager.activeNetwork ?: return false
        val capabilities =
            connectivityManager.getNetworkCapabilities(activeNetwork) ?: return false

        return capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) &&
                capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)
    }
}
