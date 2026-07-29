"use client"
import { Check } from "lucide-react"

export default function CodeSection() {
  const features = [
    { title: "Collect", description: "Logs, metrics, traces and configs from every provider" },
    { title: "Understand", description: "Builds a living model of your entire stack" },
    { title: "Detect", description: "Anomalies caught before they become incidents" },
    { title: "Reason", description: "Root cause correlated across deploys, logs and metrics" },
    { title: "Act", description: "Remediation executed inside guardrails you define" },
    { title: "Learn", description: "Every incident makes the whole system smarter" }
  ]

  return (
    <section className="w-full relative z-10 bg-[#000] overflow-hidden">
      <style>{`
        @keyframes orbit-card {
          0% { transform: rotate(0deg) translateX(200px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(200px) rotate(-360deg); }
        }
      `}</style>
      <div className="max-w-[1440px] mx-auto px-8 lg:px-4 py-24 lg:py-32 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
        {/* Left Content */}
        <div className="flex-1 space-y-8 w-full max-w-[550px] lg:-mt-24">
          <div>
            <span className="text-[#a1a1aa] font-semibold tracking-widest uppercase text-xs mb-4 block">The Operating Loop</span>
            <h2 className="text-[3rem] md:text-[4rem] lg:text-[4.5rem] font-semibold tracking-tighter leading-[1.05] text-white">
              Six moves<br />Fully autonomous.
            </h2>
          </div>
          <p className="text-lg text-[#a1a1aa] leading-relaxed font-medium">
            One continuous loop, running every second of every day — no runbooks, no handoffs, no waiting for a human.
          </p>
        </div>

        {/* Right Content - 2D Orbit */}
        <div 
          className="flex-1 w-full lg:max-w-[650px] relative min-h-[650px] pointer-events-none overflow-visible flex items-center justify-center"
        >
          <div className="w-0 h-0 relative">
            {features.map((feature, i) => {
              return (
                <div 
                  key={feature.title}
                  className="absolute -ml-[90px] -mt-[70px] w-[180px] h-[130px] border border-white/5 rounded-2xl overflow-hidden bg-[#0c0c0c] shadow-[0_10px_40px_rgba(0,0,0,0.8)] p-5 flex flex-col justify-center"
                  style={{ 
                    animation: `orbit-card 25s linear infinite`,
                    animationDelay: `-${i * (25 / 6)}s`
                  }}
                >
                  {/* Rough Stone/Paper Noise Texture */}
                  <div 
                    className="absolute inset-0 pointer-events-none opacity-[0.15]" 
                    style={{ 
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
                    }}
                  ></div>
                  
                  <h3 className="text-[1.3rem] font-serif font-bold text-[#f3f3f3] mb-2 tracking-tight drop-shadow-md relative z-10 leading-none">{feature.title}</h3>
                  <p className="text-[10px] text-[#888] leading-relaxed font-medium relative z-10 pr-2">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
