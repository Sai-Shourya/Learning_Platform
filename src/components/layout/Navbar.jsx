import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
  User,
  LogOut,
  CheckCheck,
} from 'lucide-react';
import Avatar from '../common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { useToast } from '../../context/ToastContext';

export default function Navbar({ onOpenSidebar, role }) {
  const { currentUser, logout } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useLMS();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const roleNotifications = notifications.filter((n) => n.role === role);
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (role === 'student') {
      navigate(q ? `/student/explore?q=${encodeURIComponent(q)}` : '/student/explore');
    } else {
      navigate(q ? `/teacher/my-courses?q=${encodeURIComponent(q)}` : '/teacher/my-courses');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleMarkRead = async (notificationId) => {
    try {
      await markNotificationRead(notificationId);
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsRead();
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E5EAF2] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="lg:hidden p-2 rounded-xl border border-[#E5EAF2] text-[#64748B] hover:text-[#18243A] hover:bg-[#F7F8FC]"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <form onSubmit={handleSearch} className="relative flex-1 max-w-md hidden sm:block">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              role === 'student'
                ? 'Search courses, topics, or instructors...'
                : 'Search your courses...'
            }
            className="w-full rounded-xl border border-[#E5EAF2] bg-[#F7F8FC] pl-10 pr-4 py-2 text-sm text-[#18243A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15 transition-all"
          />
        </form>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Notifications dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => {
              setNotifOpen((o) => !o);
              setProfileOpen(false);
            }}
            className="relative p-2.5 rounded-xl border border-[#E5EAF2] bg-white text-[#64748B] hover:text-[#6C4CF1] hover:border-[#DDD3FE] hover:bg-[#F0EBFF]/40 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF7A6B] text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-[#E5EAF2] shadow-card overflow-hidden z-40">
              <div className="px-4 py-3 border-b border-[#E5EAF2] flex items-center justify-between">
                <span className="text-sm font-bold text-[#18243A]">Notifications</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6C4CF1] hover:underline"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-[#E5EAF2]">
                {roleNotifications.length === 0 ? (
                  <div className="p-6 text-center text-sm text-[#64748B]">
                    You&apos;re all caught up!
                  </div>
                ) : (
                  roleNotifications.map((notif) => (
                    <button
                      key={notif.id}
                      type="button"
                      onClick={() => handleMarkRead(notif.id)}
                      className={`w-full text-left px-4 py-3.5 hover:bg-[#F7F8FC] transition-colors flex items-start gap-3 ${
                        !notif.read ? 'bg-[#F0EBFF]/30' : ''
                      }`}
                    >
                      <span
                        className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 ${
                          notif.type === 'success'
                            ? 'bg-[#0FAF9A]'
                            : notif.type === 'info'
                            ? 'bg-[#29B6D1]'
                            : 'bg-[#6C4CF1]'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-[#18243A] truncate">
                            {notif.title}
                          </p>
                          <span className="text-[11px] text-[#64748B] shrink-0">{notif.time}</span>
                        </div>
                        <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                          {notif.message}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setProfileOpen((o) => !o);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2.5 rounded-xl border border-[#E5EAF2] bg-white pl-2 pr-3 py-1.5 hover:border-[#DDD3FE] hover:bg-[#F7F8FC] transition-colors"
          >
            <Avatar
              name={currentUser?.name}
              color={currentUser?.avatarColor || '#6C4CF1'}
              size="sm"
            />
            <div className="hidden md:block text-left">
              <p className="text-xs font-bold text-[#18243A] leading-tight">
                {currentUser?.name}
              </p>
              <p className="text-[11px] text-[#64748B] capitalize">{role}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-[#64748B]" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-[#E5EAF2] shadow-card py-2 z-40">
              <div className="px-4 py-2 border-b border-[#E5EAF2]">
                <p className="text-sm font-bold text-[#18243A] truncate">{currentUser?.name}</p>
                <p className="text-xs text-[#64748B] truncate">{currentUser?.email}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate(role === 'teacher' ? '/teacher/profile' : '/student/profile');
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-[#18243A] hover:bg-[#F7F8FC] transition-colors"
              >
                <User className="w-4 h-4 text-[#64748B]" />
                <span>My Profile</span>
              </button>
              <div className="my-1 border-t border-[#E5EAF2]" />
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-[#E55342] hover:bg-[#FFF0ED] transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
