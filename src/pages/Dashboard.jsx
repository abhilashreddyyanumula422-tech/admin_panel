import React from 'react';
import { Mail, Phone, Users, BookOpen, Layers, Award } from 'lucide-react';

const Dashboard = () => {
  // Mock Data for Course Stats
  const courseStats = [
    { id: 1, name: 'Full Stack', count: 45, icon: <Layers size={20} />, color: 'bg-blue-600' },
    { id: 2, name: 'UI/UX Design', count: 32, icon: <BookOpen size={20} />, color: 'bg-indigo-500' },
    { id: 3, name: 'Data Science', count: 18, icon: <Award size={20} />, color: 'bg-cyan-500' },
  ];

  const trainers = [
    { id: 1, name: 'Vasavi', role: 'Full Stack', photo: 'https://i.pravatar.cc/150?u=1' },
    { id: 2, name: 'Jayanth', role: 'QA', photo: 'https://i.pravatar.cc/150?u=2' },
    { id: 3, name: ' Hima Teja', role: 'QA', photo: 'https://i.pravatar.cc/150?u=3' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      
      {/* 1. TOP STATS SECTION */}
      <section>
        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-6">System Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Total Users Card */}
          <div className="bg-blue-600 p-6 rounded-[2rem] text-white shadow-xl shadow-blue-100 flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-xs font-bold uppercase mb-1">Total Users</p>
              <h3 className="text-3xl font-black">124</h3>
            </div>
            <div className="bg-white/20 p-3 rounded-2xl">
              <Users size={28} />
            </div>
          </div>

          {/* Dynamic Course Stats */}
          {courseStats.map((course) => (
            <div key={course.id} className="bg-white p-6 rounded-[2rem] border border-blue-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className={`${course.color} text-white p-3 rounded-2xl shadow-lg`}>
                {course.icon}
              </div>
              <div>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{course.name}</p>
                <h3 className="text-xl font-bold text-slate-800">{course.count} <span className="text-xs text-slate-400 font-medium">Students</span></h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. TRAINER SECTION */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Available Trainers</h2>
          <button className="text-blue-600 font-bold text-sm hover:underline">View All</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-[2.5rem] border border-blue-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="relative mb-6 w-fit mx-auto">
                <img src={t.photo} className="w-24 h-24 rounded-[2rem] object-cover ring-8 ring-blue-50 group-hover:ring-blue-100 transition-all" alt={t.name} />
                <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 border-4 border-white rounded-full"></div>
              </div>
              
              <div className="text-center mb-6">
                <h3 className="font-bold text-xl text-slate-800">{t.name}</h3>
                <p className="text-blue-500 font-semibold text-sm tracking-wide">{t.role}</p>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 bg-blue-50 text-blue-600 py-3 rounded-2xl hover:bg-blue-600 hover:text-white transition-all flex justify-center">
                  <Mail size={20} />
                </button>
                <button className="flex-1 bg-blue-50 text-blue-600 py-3 rounded-2xl hover:bg-blue-600 hover:text-white transition-all flex justify-center">
                  <Phone size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Dashboard;