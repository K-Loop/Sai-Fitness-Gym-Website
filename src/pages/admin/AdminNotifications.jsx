import React from 'react';
import { Bell, CheckCircle2, AlertTriangle, Info, Clock } from 'lucide-react';

export default function AdminNotifications() {
  const notifications = [
    { id: 1, type: 'alert', title: 'Membership Expiring Soon', desc: 'Sneha Reddy (1 Year Package) expires in 5 days.', time: '10 mins ago', unread: true },
    { id: 2, type: 'success', title: 'Payment Received', desc: '₹5,000 received from Vijay Kumar via UPI for PT 1 Month.', time: '45 mins ago', unread: true },
    { id: 3, type: 'info', title: 'New Member Registration', desc: 'Dinesh Babu registered for 1 Month Package.', time: '2 hours ago', unread: false },
    { id: 4, type: 'alert', title: 'Payment Failed', desc: 'Priya Sharma 1 Month Package payment attempt failed via UPI.', time: '1 day ago', unread: false },
    { id: 5, type: 'info', title: 'Trainer Attendance Logged', desc: 'Josh Hazle checked in for morning training session.', time: '1 day ago', unread: false }
  ];

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      <div className="flex items-center justify-between pb-5 border-b border-white/5">
        <div>
          <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">System Notifications</h2>
          <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">Real-time alerts, payment logs & system activities</p>
        </div>
        <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/60 text-xs font-semibold rounded-lg cursor-pointer transition-colors border border-white/5">
          Mark All as Read
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {notifications.map((n) => {
          const isAlert = n.type === 'alert';
          const isSuccess = n.type === 'success';
          return (
            <div
              key={n.id}
              className={`p-4 rounded-xl border flex items-start gap-4 transition-all ${
                n.unread ? 'bg-[#141414] border-[#22C55E]/30' : 'bg-[#111111] border-white/5'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isAlert ? 'bg-[#EF4444]/10 text-[#EF4444]' : isSuccess ? 'bg-[#22C55E]/10 text-[#22C55E]' : 'bg-[#3B82F6]/10 text-[#3B82F6]'
                }`}
              >
                {isAlert ? <AlertTriangle className="w-4 h-4" /> : isSuccess ? <CheckCircle2 className="w-4 h-4" /> : <Info className="w-4 h-4" />}
              </div>
              <div className="flex-grow">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-sans text-xs font-bold text-white">{n.title}</h4>
                  <span className="font-sans text-[10px] text-white/30 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {n.time}
                  </span>
                </div>
                <p className="font-sans text-xs text-white/50">{n.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
