import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, Settings, LogOut, Circle, Bell } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  // 1. Added 'badge' property to menu items
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={18} />, badge: null },
    { name: 'Register User', path: '/tenants', icon: <UserPlus size={18} />, badge: null },
    { 
      name: 'Users List', 
      path: '/users', 
      icon: <Users size={18} />, 
      badge: 3 // This is the notification number
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-100 h-screen sticky top-0 flex flex-col p-6 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      
      {/* 1. LOGO SECTION */}
      <div className="flex items-center gap-3 px-2 mb-12">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-black italic shadow-lg shadow-blue-200">
          E
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-black tracking-tight text-slate-800 leading-none">EduTech</span>
          <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mt-1">Admin Pro</span>
        </div>
      </div>
      
      {/* 2. NAVIGATION WITH NOTIFICATION POP */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`group relative flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 ${
                isActive 
                ? 'bg-blue-600 text-white shadow-xl shadow-blue-100 translate-x-1' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="relative">
                {item.icon}
                {/* NOTIFICATION POP NUMBER */}
                {item.badge && !isActive && (
                  <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[9px] text-white items-center justify-center font-black border-2 border-white">
                      {item.badge}
                    </span>
                  </span>
                )}
              </div>

              {item.name}

              {isActive ? (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-sm" />
              ) : (
                <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-slate-300" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* 3. PROFILE & LOGOUT */}
      <div className="mt-auto pt-6 space-y-4">
        <Link 
          to="/settings"
          className={`group flex items-center gap-3 p-3 rounded-2xl border border-transparent transition-all ${
            location.pathname === '/settings' ? 'bg-slate-50 border-slate-100' : 'hover:bg-slate-50'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-100 to-blue-50 text-blue-600 flex items-center justify-center font-black shadow-sm group-hover:scale-110 transition-transform">
            A
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-black text-slate-800 truncate">Alex Admin</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Super User</p>
          </div>
          <Settings size={16} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
        </Link>

        <button className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all text-xs font-black uppercase tracking-widest group">
          <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" /> 
          Logout
        </button>
      </div>
    </aside>
  );
};

// Internal small helper icon
const ChevronRight = ({size, className}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);

export default Sidebar;