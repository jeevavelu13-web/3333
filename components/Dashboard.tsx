
import React from 'react';
import { Book, Clock, Trophy, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { STUDENT_MOCK, COURSES_MOCK } from '../constants';
import PerformanceChart from './PerformanceChart';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Welcome Section */}
      <section>
        <h2 className="text-2xl font-bold text-slate-900">Academic Overview</h2>
        <p className="text-slate-500">Welcome back, {STUDENT_MOCK.name.split(' ')[0]}! Here is what is happening with your studies.</p>
      </section>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Current GPA', value: STUDENT_MOCK.gpa, icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Attendance', value: `${STUDENT_MOCK.attendance}%`, icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Courses', value: COURSES_MOCK.length, icon: Book, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Credits Earned', value: '48/120', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
              </div>
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900">GPA Progression</h3>
              <p className="text-sm text-slate-500">Tracking your academic growth over semesters</p>
            </div>
            <button className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1">
              Details <ArrowUpRight size={14} />
            </button>
          </div>
          <PerformanceChart />
        </div>

        {/* Course Schedule Sidebar */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Upcoming Classes</h3>
          <div className="space-y-6">
            {[
              { time: '09:00 AM', course: 'Data Structures', room: 'Lab 302', type: 'Lecture' },
              { time: '11:30 AM', course: 'Software Engineering', room: 'Hall B', type: 'Seminar' },
              { time: '02:00 PM', course: 'Database Management', room: 'Lab 105', type: 'Lab' },
            ].map((cls, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="w-16 shrink-0 text-xs font-bold text-slate-400 mt-1 uppercase">
                  {cls.time}
                </div>
                <div className="flex-1 pb-6 border-l-2 border-slate-100 pl-6 relative">
                  <div className="absolute top-0 -left-[5px] w-2 h-2 rounded-full bg-blue-500 group-hover:scale-150 transition-transform"></div>
                  <h4 className="font-semibold text-slate-800 leading-none">{cls.course}</h4>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-slate-500">{cls.room}</span>
                    <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full font-bold uppercase tracking-wider">
                      {cls.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-3 border border-slate-200 rounded-xl text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-colors">
            View Full Calendar
          </button>
        </div>
      </div>

      {/* Courses List */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-900">Active Courses</h3>
          <button className="text-blue-600 text-sm font-bold">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COURSES_MOCK.map((course) => (
            <div key={course.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:border-blue-200 transition-colors cursor-pointer group">
              <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Book size={28} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{course.code}</span>
                  <span className="text-xs font-bold text-slate-400">{course.credits} Credits</span>
                </div>
                <h4 className="text-lg font-bold text-slate-900 mt-1">{course.name}</h4>
                <div className="flex items-center gap-2 mt-3 text-sm text-slate-500">
                  <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center">
                    <Users size={12} />
                  </div>
                  <span>{course.instructor}</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="h-2 flex-1 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[75%]"></div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">75% COMPLETE</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
