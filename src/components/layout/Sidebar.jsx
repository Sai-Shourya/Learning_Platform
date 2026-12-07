import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut, X, Sparkles } from 'lucide-react';
import Logo from '../common/Logo';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar({ items, roleLabel, isOpen, onClose }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E5EAF2] w-64">
      <div className="flex items-center justify-between px-6 h-16 border-b border-[#E5EAF2]">
        <NavLink to="/" onClick={onClose}>
          <Logo />
        </NavLink>
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-xl text-[#64748B] hover:bg-[#F7F8FC]"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 pt-5 pb-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0EBFF] text-[#6C4CF1] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{roleLabel}</span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-[#F0EBFF] text-[#6C4CF1] shadow-sm'
                    : 'text-[#64748B] hover:bg-[#F7F8FC] hover:text-[#18243A]'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#E5EAF2]">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#64748B] hover:bg-[#FFF0ED] hover:text-[#E55342] transition-colors"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block shrink-0">{navContent}</aside>

      {/* Mobile / Tablet drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#18243A]/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="relative z-50 h-full">{navContent}</div>
        </div>
      )}
    </>
  );
}
