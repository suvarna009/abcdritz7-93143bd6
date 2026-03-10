import React, { useState, useEffect } from 'react';

export default function ProgramsOfferedSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation on mount
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="programs" className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center overflow-hidden py-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse animation-delay-4000"></div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Top accent */}
        <div
          className={`inline-block mb-8 transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="flex items-center gap-3 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 backdrop-blur-sm">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-blue-300 tracking-widest uppercase">Learning Pathways</span>
          </div>
        </div>

        {/* Main heading */}
        <h2
          className={`text-6xl md:text-7xl font-black text-white mb-8 leading-tight transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Programs
          <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Available Now
          </span>
        </h2>

        {/* Description */}
        <p
          className={`text-lg md:text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          } transition-delay-200`}
        >
          From intensive 3-hour workshops to comprehensive 3-month transformative courses. Our AI and automation learning programs are constantly evolving to keep pace with the industry.
        </p>

        {/* Course range indicators */}
        <div
          className={`flex flex-col md:flex-row justify-center gap-8 mb-16 transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          } transition-delay-300`}
        >
          {/* Quick workshops */}
          <div className="group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 -z-1"></div>
              <div className="relative bg-slate-900 border border-blue-500/20 rounded-2xl p-8 group-hover:border-blue-500/50 transition duration-500 backdrop-blur-sm">
                <div className="text-4xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  3 Hrs
                </div>
                <p className="text-slate-300 font-medium">Quick Workshops</p>
                <p className="text-slate-500 text-sm mt-2">Fast-paced intro modules</p>
              </div>
            </div>
          </div>

          {/* To */}
          <div className="flex items-center justify-center">
            <div className="text-slate-500 font-light text-2xl">→</div>
          </div>

          {/* Full programs */}
          <div className="group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 -z-1"></div>
              <div className="relative bg-slate-900 border border-blue-500/20 rounded-2xl p-8 group-hover:border-blue-500/50 transition duration-500 backdrop-blur-sm">
                <div className="text-4xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  3 Months
                </div>
                <p className="text-slate-300 font-medium">Full Programs</p>
                <p className="text-slate-500 text-sm mt-2">Deep-dive mastery tracks</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-6 justify-center items-center transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          } transition-delay-500`}
        >
          {/* Primary CTA */}
        <button 
            onClick={() => window.open("https://lms.ritz7.ai", "_blank")}
            className="group relative"
        >              
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300 group-active:opacity-50"></div>
            <div className="relative px-8 py-4 bg-slate-950 rounded-lg font-bold text-white flex items-center gap-2 group-hover:bg-slate-900 transition duration-300">
              View All Courses
              <svg className="w-4 h-4 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </button>

          {/* Secondary CTA */}
          <button className="px-8 py-4 rounded-lg font-bold text-blue-300 border border-blue-500/50 hover:border-blue-500 hover:bg-blue-500/10 transition duration-300 group flex items-center gap-2">
            Learn More
            <svg className="w-4 h-4 group-hover:translate-y-0.5 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>

        {/* Bottom accent text */}
        <p className="mt-16 text-slate-500 text-sm tracking-widest uppercase">
          Designed for the rapidly evolving AI landscape
        </p>
      </div>
    </section>
  );
}