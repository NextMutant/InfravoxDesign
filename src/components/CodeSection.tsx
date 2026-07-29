"use client"
import { Check } from "lucide-react"

export default function CodeSection() {
  const features = [
    { title: "Collect", description: "Logs, metrics, traces and configs from every provider" },
    { title: "Understand", description: "Contextualize raw telemetry data into unified dependency graphs" },
    { title: "Detect", description: "Identify hidden anomalies and surface critical incidents in real-time" },
    { title: "Reason", description: "Perform autonomous root-cause analysis using advanced AI models" },
    { title: "Act", description: "Execute automated remediation playbooks to instantly resolve issues" },
    { title: "Learn", description: "Continuously adapt thresholds and prevent future regressions" }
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
                  className="absolute -ml-[80px] -mt-[60px] w-[160px] h-[120px] border border-white/10 rounded-2xl overflow-hidden bg-black/90 backdrop-blur-xl shadow-2xl p-4 flex flex-col justify-center"
                  style={{ 
                    animation: `orbit-card 25s linear infinite`,
                    animationDelay: `-${i * (25 / 6)}s`
                  }}
                >
                  {/* Subtle top glare */}
                  <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
                  
                  <h3 className="text-[1.1rem] font-semibold text-white mb-1 tracking-tight drop-shadow-md">{feature.title}</h3>
                  <p className="text-[10px] text-[#a1a1aa] leading-snug font-medium line-clamp-3">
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
