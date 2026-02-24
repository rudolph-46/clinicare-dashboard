'use client';

import { useState } from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const notifications = [
    { id: 1, title: 'New appointment', message: 'Dr. Smith has a new appointment at 2:00 PM', time: '5 min ago', read: false },
    { id: 2, title: 'Payment received', message: 'Payment of $150 received from John Doe', time: '1 hour ago', read: false },
    { id: 3, title: 'Room available', message: 'Room 102 is now available', time: '2 hours ago', read: true },
  ];

  return (
    <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search patients, doctors, appointments..."
            className="w-full pl-12 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-100 focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="relative p-2 rounded-xl hover:bg-neutral-100 transition-colors"
          >
            <Bell className="w-5 h-5 text-neutral-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-dropdown border border-neutral-200 overflow-hidden z-50">
              <div className="p-4 border-b border-neutral-200">
                <h3 className="font-semibold text-neutral-900">Notifications</h3>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-b border-neutral-100 hover:bg-neutral-50 cursor-pointer ${
                      !notification.read ? 'bg-primary-50/50' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${!notification.read ? 'bg-primary' : 'bg-transparent'}`} />
                      <div className="flex-1">
                        <p className="font-medium text-sm text-neutral-900">{notification.title}</p>
                        <p className="text-sm text-neutral-500 mt-0.5">{notification.message}</p>
                        <p className="text-xs text-neutral-400 mt-1">{notification.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-neutral-200">
                <button className="w-full text-center text-sm text-primary font-medium hover:text-primary-600">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-100 transition-colors"
          >
            <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-primary font-semibold text-sm">AD</span>
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-neutral-900">Admin User</p>
              <p className="text-xs text-neutral-500">Administrator</p>
            </div>
            <ChevronDown className="w-4 h-4 text-neutral-400 hidden md:block" />
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-dropdown border border-neutral-200 overflow-hidden z-50">
              <div className="p-4 border-b border-neutral-200">
                <p className="font-medium text-neutral-900">Admin User</p>
                <p className="text-sm text-neutral-500">admin@clinicare.com</p>
              </div>
              <div className="p-2">
                <button className="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 rounded-lg">
                  Profile Settings
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 rounded-lg">
                  Account Settings
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-error-500 hover:bg-error-50 rounded-lg">
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
