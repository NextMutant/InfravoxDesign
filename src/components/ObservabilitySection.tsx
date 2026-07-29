"use client";
import { useState, useEffect, useRef } from "react";
import { 
  BarChart2, ShieldCheck, Share2, Search, Target
} from "lucide-react";

export default function ObservabilitySection() {
  const [step, setStep] = useState(0); // 0 = initial, 1 = root cause found, 2 = resolved

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 4000); // Change state every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-[#000] py-24 lg:py-32 relative z-10">
      {/* 70% width divider line (leaves 15% on left/right) */}
      <div className="absolute top-0 left-[15%] right-[15%] h-px bg-white/10"></div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col xl:flex-row justify-between items-start gap-8 xl:gap-12 mb-20">
          <div className="flex-1">
            <div className="text-[#a1a1aa] mb-6">
              <span className="text-sm font-semibold tracking-wide uppercase">Interactive product tour</span>
            </div>
            <h2 className="text-[2rem] md:text-[2.5rem] lg:text-[3.2rem] font-semibold tracking-tighter leading-[1.1] text-white whitespace-nowrap">
              From alert to resolution In seconds.
            </h2>
          </div>
          <div className="xl:mt-[44px]">
            <p className="text-xl text-[#a1a1aa] leading-relaxed max-w-lg">
              Example incident walkthrough — scripted for the tour, not live telemetry.
            </p>
          </div>
        </div>

        {/* Dashboard Window */}
        <div 
           className="w-full bg-[#050505] border-t border-l border-r border-white/10 rounded-t-2xl shadow-2xl flex flex-col font-sans h-[700px]"
           style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)' }}
        >
          
          {/* Top Navigation */}
          <div className="h-14 border-b border-white/10 flex items-center justify-between px-4 bg-[#050505]">
             <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-white/10 border border-white/5 px-4 py-2 rounded-lg text-white">
                   <Target className="w-4 h-4 text-white" />
                   <span className="text-sm font-semibold">War Room</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg text-[#888] hover:text-white transition-colors cursor-pointer">
                   <Share2 className="w-4 h-4" />
                   <span className="text-sm font-medium">Infrastructure Graph</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg text-[#888] hover:text-white transition-colors cursor-pointer">
                   <Search className="w-4 h-4" />
                   <span className="text-sm font-medium">AI Investigation</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg text-[#888] hover:text-white transition-colors cursor-pointer">
                   <ShieldCheck className="w-4 h-4" />
                   <span className="text-sm font-medium">Security</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg text-[#888] hover:text-white transition-colors cursor-pointer">
                   <BarChart2 className="w-4 h-4" />
                   <span className="text-sm font-medium">FinOps</span>
                </div>
             </div>
             <div className="flex items-center gap-2 px-4">
                <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                <span className="text-xs font-bold text-[#888] tracking-widest uppercase">Demo Scenario</span>
             </div>
          </div>

          {/* Main Content Split */}
          <div className="flex-1 flex flex-col lg:flex-row min-h-0 bg-[#0a0a0a] relative">
            
            {/* Left Graph Panel */}
            <div className="flex-1 relative overflow-hidden flex items-center justify-center min-h-[400px]">
               {/* Checkered Grid Background */}
               <div 
                 className="absolute inset-0 pointer-events-none z-0 opacity-50"
                 style={{ 
                   backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)', 
                   backgroundSize: '40px 40px',
                   maskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)',
                   WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)'
                 }}
               ></div>

               {/* SVG Connections */}
               <svg 
                  className="absolute top-1/2 left-1/2 pointer-events-none z-0" 
                  style={{ width: '800px', height: '800px', transform: 'translate(-50%, -50%)' }} 
                  viewBox="-400 -400 800 800"
               >
                  {/* User Service to Payment Service (Flow IN) */}
                  <line x1="0" y1="0" x2="-220" y2="-80" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-in" opacity="0.6" />
                  
                  {/* Payment Service to others (Flow OUT) */}
                  <line x1="0" y1="0" x2="180" y2="-80" stroke={step === 2 ? "#3b82f6" : "#ef4444"} strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-out" opacity="0.8" />
                  <line x1="0" y1="0" x2="180" y2="120" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-out" opacity="0.6" />
                  <line x1="0" y1="0" x2="60" y2="180" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-out" opacity="0.6" />
                  <line x1="0" y1="0" x2="-180" y2="140" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-out" opacity="0.6" />
               </svg>

               {/* Center Node */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  {/* Attention-grabbing ping animation layer */}
                  <div className={`absolute inset-0 rounded-2xl ${step === 2 ? 'bg-emerald-500/30' : 'bg-rose-500/30'} animate-ping opacity-75 duration-1000`}></div>
                  
                  {/* Actual Node */}
                  <div className={`relative w-[180px] h-[90px] bg-[#050505] border-2 ${step === 2 ? 'border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.3)]' : 'border-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.4)]'} rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-all duration-300`}>
                     <span className="text-white font-bold text-lg tracking-wide">Payment</span>
                     <span className="text-white font-bold text-lg tracking-wide">Service</span>
                     
                     {/* Glowing Status Dot */}
                     <div className={`absolute -top-2 -right-2 w-5 h-5 rounded-full ${step === 2 ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.8)]' : 'bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.8)]'} border-2 border-[#050505]`}></div>
                  </div>
               </div>

               {/* Peripheral Nodes */}
               <Node label="User" sub="Service" x="-220" y="-80" />
               <Node label="API" sub="Gateway" x="-30" y="-180" />
               <Node label="Database" sub="Primary" x="180" y="-80" />
               <Node label="Database" sub="Replica" x="180" y="120" />
               <Node label="Cache" sub="Layer" x="60" y="180" />
               <Node label="External" sub="Service" x="-180" y="140" />
            </div>

            {/* Right Sidebar Details */}
            <div className="w-full lg:w-[400px] border-l border-white/10 bg-[#050505] flex flex-col p-5 overflow-visible space-y-3 relative z-20">
               
               {/* Card 1 */}
               <div className={`${step === 2 ? 'bg-[#0a0a0a] border-emerald-500/30' : 'bg-[#0a0a0a] border-rose-500/30'} border rounded-xl p-4 shadow-sm transition-colors duration-500`}>
                  <div className="flex items-center justify-between mb-3">
                     <span className={`text-xs font-semibold tracking-wider ${step === 2 ? 'text-emerald-400' : 'text-rose-400'} uppercase`}>
                        {step === 0 ? "Incident Detected" : step === 1 ? "Investigating" : "Resolved (Demo)"}
                     </span>
                     <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-white/5 bg-white/5">
                        <div className={`w-1.5 h-1.5 rounded-full ${step === 2 ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                        <span className={`text-[10px] font-semibold ${step === 2 ? 'text-emerald-400' : 'text-rose-400'} uppercase tracking-wide`}>
                           {step === 2 ? "Healthy" : "Critical"}
                        </span>
                     </div>
                  </div>
                  <h3 className="text-base font-semibold text-white leading-tight">
                     {step === 2 ? "Payment service recovered" : "High error rate in payment service"}
                  </h3>
               </div>

               {/* Card 2 (Animated) */}
               <div 
                  className={`transition-all duration-1000 ease-out overflow-hidden ${step === 1 ? 'opacity-100' : 'opacity-0'}`}
                  style={{ 
                    display: 'grid', 
                    gridTemplateRows: step === 1 ? '1fr' : '0fr'
                  }}
               >
                 <div className="min-h-0">
                   <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-4 shadow-sm mt-3">
                      <div className="mb-2">
                         <span className="text-xs font-semibold tracking-wider text-[#a1a1aa] uppercase">AI Root Cause</span>
                      </div>
                      <p className="text-[13px] text-[#a1a1aa] leading-relaxed">
                         Connection pool exhausted after <span className="bg-white/10 text-white font-mono px-1.5 py-0.5 rounded text-[11px]">checkout-svc@v4.12.1</span> deploy at 14:22 UTC introduced unoptimized queries.
                      </p>
                   </div>
                 </div>
               </div>

               {/* Card 3 */}
               <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-4 shadow-sm">
                  <div className="mb-3">
                     <span className="text-xs font-semibold tracking-wider text-[#a1a1aa] uppercase">Impact</span>
                  </div>
                  <div className="grid grid-cols-2 gap-y-4 gap-x-4">
                     <div>
                        <div className="text-[11px] font-medium text-[#666] mb-1">Users affected</div>
                        <div className="text-xl font-semibold text-white">12,843</div>
                     </div>
                     <div>
                        <div className="text-[11px] font-medium text-[#666] mb-1">Services</div>
                        <div className="text-xl font-semibold text-white">3</div>
                     </div>
                     <div>
                        <div className="text-[11px] font-medium text-[#666] mb-1">Duration</div>
                        <div className="text-xl font-semibold text-white">4m 32s</div>
                     </div>
                     <div>
                        <div className="text-[11px] font-medium text-[#666] mb-1">Revenue at risk</div>
                        <div className="text-xl font-semibold text-white">$18.4k</div>
                     </div>
                  </div>
               </div>

               {/* Card 4 */}
               <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-4 shadow-sm flex flex-col justify-between">
                  <div>
                     <div className="mb-2">
                        <span className="text-xs font-semibold tracking-wider text-[#a1a1aa] uppercase">Recommended Fix</span>
                     </div>
                     <p className="text-[13px] text-[#a1a1aa] leading-relaxed mb-4">
                        Roll back to <span className="bg-white/10 text-white font-mono px-1.5 py-0.5 rounded text-[11px]">v4.11.9</span> and raise pool to 60. Recovery: ~90s.
                     </p>
                  </div>
                  <div>
                     <button className={`w-full font-semibold py-2.5 rounded-lg transition-colors text-sm ${step === 2 ? 'bg-[#4f8664] text-white cursor-default' : 'bg-[#6366f1] hover:bg-[#4f46e5] text-white shadow-[0_0_20px_rgba(99,102,241,0.2)]'}`}>
                        {step === 2 ? "Remediation complete" : "Run Remediation"}
                     </button>
                     <p className="text-center text-[10px] text-[#666] mt-3">Demo scenario — no live systems are changed.</p>
                  </div>
               </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Node({ label, sub, x, y }: { label: string, sub: string, x: string, y: string }) {
  return (
    <div 
      className="absolute top-1/2 left-1/2 z-10 w-[140px] h-[70px] bg-[#050505] border border-white/10 rounded-xl shadow-lg flex flex-col items-center justify-center cursor-pointer hover:border-white/30 transition-colors"
      style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
    >
      <span className="text-white font-medium text-[13px]">{label}</span>
      <span className="text-white font-medium text-[13px]">{sub}</span>
    </div>
  );
}
