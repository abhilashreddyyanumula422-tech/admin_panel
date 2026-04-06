import React, { useState } from 'react';
import { 
  FileText, Calendar, CreditCard, BookOpen, 
  GraduationCap, CheckCircle, Clock, Download,
  IndianRupee, ShieldCheck, Users as UsersIcon, Wallet, Activity,
  Cpu, Layers, Briefcase
} from 'lucide-react';

const Users = () => {
  const [users] = useState([
    { 
      id: 'USR-26-001', 
      name: 'John Doe', 
      course: 'Java Full Stack', 
      type: 'Both', // Internship or Course or Both
      specialization: 'Java',
      joinDate: '12 March 2026', 
      totalFee: 50000,
      paidAmount: 50000,
      education: 'B.Tech CS'
    },
    { 
      id: 'USR-26-002', 
      name: 'Jane Smith', 
      course: 'Python Mastery', 
      type: 'Course',
      specialization: 'Python',
      joinDate: '15 March 2026', 
      totalFee: 40000,
      paidAmount: 20000,
      education: 'B.Des Visual'
    },
    { 
      id: 'USR-26-003', 
      name: 'Mike Ross', 
      course: 'Data Science', 
      type: 'Internship',
      specialization: 'Python',
      joinDate: '01 April 2026', 
      totalFee: 60000,
      paidAmount: 15000,
      education: 'B.Sc Statistics'
    },
  ]);

  const totalReceived = users.reduce((a, b) => a + b.paidAmount, 0);
  const totalPending = users.reduce((a, b) => a + (b.totalFee - b.paidAmount), 0);

  const downloadReport = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] p-4 lg:p-10 font-sans selection:bg-blue-100 text-slate-900">
      
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          .print-hidden { display: none !important; }
          .print-area { border: none !important; box-shadow: none !important; width: 100% !important; margin: 0 !important; }
          body { background: white !important; }
        }
      `}} />

      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-8 flex justify-between items-center print-hidden">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 p-3 rounded-2xl shadow-xl shadow-indigo-100">
            <ShieldCheck className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">Elite <span className="text-indigo-600">Registry</span></h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mt-1">Management Portal v4.5</p>
          </div>
        </div>

        <button 
          onClick={downloadReport}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-600 transition-all active:scale-95 text-xs uppercase tracking-widest"
        >
          <Download size={18} />
          <span>Generate PDF</span>
        </button>
      </div>

      {/* TOP STATS CARDS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 print-hidden">
        <div className="bg-white p-6 rounded-[2rem] border border-blue-50 shadow-sm flex items-center gap-5">
          <div className="bg-blue-50 p-4 rounded-2xl text-blue-600"><UsersIcon size={24} /></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Students</p>
            <h3 className="text-2xl font-black text-slate-800">{users.length}</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-[2rem] border border-blue-50 shadow-sm flex items-center gap-5">
          <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600"><Wallet size={24} /></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Received Capital</p>
            <h3 className="text-2xl font-black text-slate-800">₹{totalReceived.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-blue-50 shadow-sm flex items-center gap-5">
          <div className="bg-amber-50 p-4 rounded-2xl text-amber-600"><Activity size={24} /></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Dues</p>
            <h3 className="text-2xl font-black text-slate-800">₹{totalPending.toLocaleString()}</h3>
          </div>
        </div>
      </div>

      {/* MAIN TABLE */}
      <div className="max-w-7xl mx-auto bg-white rounded-[2.5rem] border border-blue-100 shadow-2xl shadow-blue-900/5 overflow-hidden print-area">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-blue-50">
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Student Profile</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Specialization</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Enrollment Type</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Joining Info</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Status</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Payment Info</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50/50">
              {users.map((u) => {
                const balance = u.totalFee - u.paidAmount;
                const isPaid = balance === 0;
                const progress = (u.paidAmount / u.totalFee) * 100;

                return (
                  <tr key={u.id} className="hover:bg-indigo-50/5 transition-colors duration-200">
                    {/* PROFILE */}
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-base border border-indigo-100">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-black text-slate-800 text-sm leading-none mb-1">{u.name}</p>
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{u.id}</p>
                        </div>
                      </div>
                    </td>

                    {/* NEW COLUMN: SPECIALIZATION (Java/Python) */}
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2">
                         <div className={`px-2 py-1 rounded-lg text-[10px] font-black border uppercase flex items-center gap-1.5 ${u.specialization === 'Java' ? 'bg-orange-50 text-orange-600 border-orange-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                           <Cpu size={12} />
                           {u.specialization}
                         </div>
                      </div>
                    </td>

                    {/* NEW COLUMN: ENROLLMENT TYPE (Internship/Course) */}
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black border uppercase tracking-tight flex items-center gap-1.5 ${
                          u.type === 'Both' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 
                          u.type === 'Internship' ? 'bg-purple-50 text-purple-700 border-purple-100' : 
                          'bg-slate-100 text-slate-600 border-slate-200'
                        }`}>
                          {u.type === 'Internship' ? <Briefcase size={12} /> : <Layers size={12} />}
                          {u.type}
                        </span>
                      </div>
                    </td>

                    {/* JOINING INFO */}
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2 text-slate-600 font-bold text-[11px] uppercase">
                        <Calendar size={13} className="text-indigo-300" />
                        {u.joinDate}
                      </div>
                      <div className="text-[9px] font-black text-slate-300 uppercase mt-1">
                        {u.education}
                      </div>
                    </td>

                    {/* PROGRESS STATUS */}
                    <td className="px-6 py-6">
                      <div className="flex flex-col items-center justify-center">
                        <div className="relative w-9 h-9 flex items-center justify-center bg-slate-50 rounded-full border border-slate-100">
                          <svg className="w-full h-full -rotate-90 p-1" viewBox="0 0 36 36">
                            <circle cx="18" cy="18" r="16" fill="none" className="stroke-white" strokeWidth="3" />
                            <circle 
                              cx="18" cy="18" r="16" fill="none" 
                              className={isPaid ? "stroke-emerald-400" : "stroke-indigo-400"} 
                              strokeWidth="3" 
                              strokeDasharray={`${progress}, 100`} 
                              strokeLinecap="round" 
                            />
                          </svg>
                          <span className="absolute text-[8px] font-black text-indigo-600">{Math.round(progress)}%</span>
                        </div>
                      </div>
                    </td>

                    {/* PAYMENT INFO */}
                    <td className="px-6 py-6 text-right">
                      <div className="space-y-1">
                        <div className="flex items-center justify-end gap-1 font-black text-slate-800 text-sm">
                          <IndianRupee size={12} className="text-slate-400" />
                          {u.paidAmount.toLocaleString()}
                        </div>
                        {balance > 0 ? (
                          <div className="flex flex-col items-end">
                            <div className="bg-amber-50 text-amber-700 px-2.5 py-1 rounded-lg text-[8px] font-black uppercase border border-amber-100 inline-flex items-center gap-1">
                              <Clock size={10} /> Bal: ₹{balance.toLocaleString()}
                            </div>
                          </div>
                        ) : (
                          <div className="text-emerald-500 flex items-center justify-end gap-1 text-[9px] font-black uppercase">
                            <CheckCircle size={14} /> Full Paid
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;