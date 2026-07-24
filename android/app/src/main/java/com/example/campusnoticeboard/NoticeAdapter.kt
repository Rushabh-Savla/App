// Student ID: STU12345678
package com.example.campusnoticeboard

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * RecyclerView Adapter for displaying Campus Notices in a scrollable list.
 * Converts timestamp to readable date/time format (e.g., "24 Jul 2026, 05:30 PM").
 */
class NoticeAdapter(
    private var noticeList: List<Notice>
) : RecyclerView.Adapter<NoticeAdapter.NoticeViewHolder>() {

    class NoticeViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val tvTitle: TextView = itemView.findViewById(R.id.tvNoticeTitle)
        val tvDescription: TextView = itemView.findViewById(R.id.tvNoticeDescription)
        val tvCreatedBy: TextView = itemView.findViewById(R.id.tvNoticeCreatedBy)
        val tvTimestamp: TextView = itemView.findViewById(R.id.tvNoticeTimestamp)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): NoticeViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_notice, parent, false)
        return NoticeViewHolder(view)
    }

    override fun onBindViewHolder(holder: NoticeViewHolder, position: Int) {
        val notice = noticeList[position]

        holder.tvTitle.text = notice.title ?: "Untitled Notice"
        holder.tvDescription.text = notice.description ?: "No description provided."
        holder.tvCreatedBy.text = "By: ${notice.createdBy ?: "Unknown"}"

        // Format Timestamp into readable date format e.g. "24 Jul 2026, 05:30 PM"
        val timestamp = notice.timestamp ?: 0L
        if (timestamp > 0) {
            val dateFormat = SimpleDateFormat("dd MMM yyyy, hh:mm a", Locale.getDefault())
            val date = Date(timestamp)
            holder.tvTimestamp.text = dateFormat.format(date)
        } else {
            holder.tvTimestamp.text = "Just now"
        }
    }

    override fun getItemCount(): Int = noticeList.size

    fun updateNotices(newNotices: List<Notice>) {
        this.noticeList = newNotices
        notifyDataSetChanged()
    }
}
