import React, { useState, useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  BarChart, Bar
} from 'recharts';
import { Calendar, ChevronRight, Download, BarChart2, TrendingUp, AlertTriangle } from 'lucide-react';

export default function DrivingReport({ logs }) {
  // Pre-compiled Mock Commute Commute Data for realistic visualization
  const tripData = useMemo(() => [
    { time: '08:00', alertness: 98, blinks: 12, yawns: 0, distractedSeconds: 2 },
    { time: '08:02', alertness: 95, blinks: 14, yawns: 0, distractedSeconds: 4 },
    { time: '08:04', alertness: 96, blinks: 13, yawns: 0, distractedSeconds: 3 },
    { time: '08:06', alertness: 88, blinks: 18, yawns: 1, distractedSeconds: 12 }, // Distracted dip
    { time: '08:08', alertness: 94, blinks: 11, yawns: 0, distractedSeconds: 2 },
    { time: '08:10', alertness: 72, blinks: 24, yawns: 2, distractedSeconds: 15 }, // Drowsy warning dips
    { time: '08:12', alertness: 55, blinks: 32, yawns: 3, distractedSeconds: 8 },  // Near-crash alert dips
    { time: '08:14', alertness: 92, blinks: 15, yawns: 0, distractedSeconds: 3 }
  ], []);

  const focusData = useMemo(() => [
    { name: 'Focused', value: 72, color: '#3DDC97' },   // Green
    { name: 'Distracted', value: 18, color: '#FF9F1C' }, // Orange
    { name: 'Fatigued', value: 10, color: '#FF4D5E' }    // Red
  ], []);

  // Summary counts
  const totalBlinks = tripData.reduce((acc, curr) => acc + curr.blinks, 0);
  const totalYawns = tripData.reduce((acc, curr) => acc + curr.yawns, 0);
  const totalDistractedTime = tripData.reduce((acc, curr) => acc + curr.distractedSeconds, 0);

  return (
    <section id="report" className="relative py-24 bg-[#05070D]/70 border-b border-white/5 overflow-hidden">
      
      {/* Background neon highlights */}
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left max-w-xl">
            <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-full px-4.5 py-1 text-xs font-semibold text-secondary mb-4">
              <BarChart2 className="w-3.5 h-3.5" />
              SAFETY TELEMETRY REPORT
            </div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-4">
              Post-commute Safety Report
            </h2>
            <p className="font-sans text-[#9AA5B8] text-sm md:text-base leading-relaxed">
              Analyze driver metrics compiled over a typical 15-minute commute showing fatigue dips, reaction speeds, and focal logs.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-white/5 border border-white/5 rounded-2xl px-4 py-2 text-xs font-semibold text-white">
              <Calendar className="w-4 h-4 text-primary" />
              SESSION: TODAY, 08:00 AM
            </div>
            <button className="cursor-pointer bg-primary hover:bg-primary/95 text-[#05070D] font-display font-extrabold text-xs uppercase px-5 py-2.5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] hover:-translate-y-0.5 flex items-center gap-1.5">
              <Download className="w-4 h-4" />
              Export PDF
            </button>
          </div>
        </div>

        {/* Dashboard report summaries */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: 'AVERAGE ALERTNESS', value: '88.5%', desc: 'Safe limits (Target >85%)', icon: TrendingUp, color: 'text-success' },
            { label: 'TOTAL MICROSLEEP BLINKS', value: `${totalBlinks} blinks`, desc: 'Average duration: 185ms', icon: Calendar, color: 'text-primary' },
            { label: 'TOTAL ACCIDENT RISKS AVERTED', value: '4 events', desc: 'Alert trigger response < 0.4s', icon: AlertTriangle, color: 'text-danger' }
          ].map((stat, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-3xl flex items-center justify-between border border-white/5">
              <div>
                <span className="font-sans text-[10px] text-[#9AA5B8] font-extrabold uppercase tracking-wider block mb-1">
                  {stat.label}
                </span>
                <span className={`font-display font-black text-2xl ${stat.color} block mb-1`}>
                  {stat.value}
                </span>
                <span className="font-sans text-[11px] text-[#9AA5B8]">
                  {stat.desc}
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 text-[#9AA5B8]">
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        {/* Charts Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Area Chart: Commute Alertness profile (8 cols) */}
          <div className="lg:col-span-8 glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between min-h-[400px]">
            <div>
              <h3 className="font-display font-bold text-base text-white mb-2">Driver Commute Alertness Profile</h3>
              <p className="font-sans text-xs text-[#9AA5B8] mb-6">Real-time safety confidence index (%). Red highlights are drowsiness warnings.</p>
            </div>

            <div className="flex-grow w-full h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tripData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorAlert" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#00E5FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                  <XAxis dataKey="time" stroke="#9AA5B8" fontSize={10} tickLine={false} />
                  <YAxis domain={[40, 100]} stroke="#9AA5B8" fontSize={10} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#05070D', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px' }}
                    labelStyle={{ color: '#F4F6FB', fontFamily: 'Sora', fontSize: '11px', fontWeight: 'bold' }}
                    itemStyle={{ color: '#00E5FF', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="alertness" stroke="#00E5FF" strokeWidth={3} fillOpacity={1} fill="url(#colorAlert)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Cabin focus distribution & events (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            
            {/* Pie Chart: Focus Breakdown */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl flex flex-col justify-between items-center text-center">
              <h3 className="font-display font-bold text-sm text-white self-start mb-6">Cabin Focus Breakdown</h3>
              
              <div className="w-full h-[180px] relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={focusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {focusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Value display inside ring */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display font-black text-2xl text-white">72%</span>
                  <span className="font-sans text-[9px] text-[#9AA5B8] uppercase">Focused Time</span>
                </div>
              </div>

              {/* Legend */}
              <div className="flex gap-4 justify-center items-center mt-6 flex-wrap">
                {focusData.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="font-sans text-[10px] text-[#9AA5B8] font-bold">{item.name} ({item.value}%)</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
