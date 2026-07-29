"use client"
import { useState } from "react"

const specialists = [
  {
    id: "incident",
    label: "SRE Agent",
    title: "Autonomous incident detection and recovery",
    description: "Watches every alert, correlates signals, drives incidents from detection to verified recovery."
  },
  {
    id: "kubernetes",
    label: "Kubernetes Agent",
    title: "Proactive cluster health monitoring",
    description: "Tracks pods, deploys and rollouts. Catches crash loops, OOM kills and failed rollouts before users do."
  },
  {
    id: "security",
    label: "Security Agent",
    title: "Automated threat and vulnerability scanning",
    description: "Continuously scans IAM, network policies, secrets and RBAC. Prioritizes findings by blast radius."
  },
  {
    id: "finops",
    label: "FinOps Agent",
    title: "Intelligent cloud cost optimization",
    description: "Hunts idle resources, flags spend anomalies and proposes rightsizing backed by real utilization data."
  },
  {
    id: "cicd",
    label: "CI/CD Agent",
    title: "Pipeline monitoring and safe rollbacks",
    description: "Monitors every pipeline and release. Correlates bad deploys to incidents and drives safe rollbacks."
  },
  {
    id: "codereview",
    label: "Code Review Agent",
    title: "Context-aware infrastructure PR reviews",
    description: "Reviews pull requests with infrastructure context — catching config drift and risky changes pre-merge."
  }
]

export default function SpecialistsSection() {
  const [active, setActive] = useState(0)

  return (
    <section className="w-full bg-[#000] pt-12 pb-24 lg:pt-12 lg:pb-32 relative z-10 overflow-hidden -mt-12">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-4 flex flex-col items-center">
        
        <div className="text-center max-w-[800px] mb-16">
          <h2 className="text-[3rem] md:text-[3.5rem] lg:text-[4rem] font-semibold tracking-tighter leading-[1.05] text-white mb-6">
            Six specialists Always watching.
          </h2>
          <p className="text-lg text-[#a1a1aa] leading-relaxed font-medium">
            A team that never sleeps, never pages you for things it can handle, and gets sharper with every incident.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="w-full h-[400px] flex gap-1 sm:gap-2">
          {specialists.map((item, index) => {
            const isActive = active === index;
            const distance = Math.abs(index - active);
            
            // Calculate exponential flex proportion to create dramatic 3D perspective
            let flexValue = 1;
            if (isActive) flexValue = 40; // Active card takes ~70% of space
            else if (distance === 1) flexValue = 8; // Immediate neighbors take ~14%
            else if (distance === 2) flexValue = 4; // 2 spots away take ~7%
            else if (distance === 3) flexValue = 2; // 3 spots away take ~3.5%

            return (
              <div
                key={item.id}
                onClick={() => setActive(index)}
                className="relative rounded-lg overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#0a0a0a] border border-white/10 group"
                style={{ flex: `${flexValue} 1 0%`, minWidth: isActive ? 'auto' : '40px' }}
              >
                {/* Subtle Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Dark Vignette to make text readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Content Container */}
                <div className="absolute inset-0">
                  
                  {/* Active State Content */}
                  <div className={`absolute bottom-6 left-6 lg:bottom-10 lg:left-10 w-[600px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? 'opacity-100 translate-y-0 delay-200 pointer-events-auto' : 'opacity-0 translate-y-8 pointer-events-none'}`}>
                     <span className="text-[10px] sm:text-xs font-bold tracking-widest text-[#888] uppercase mb-4 block">
                       {item.label}
                     </span>
                     <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                       {item.title}
                     </h3>
                     <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
                       {item.description}
                     </p>
                  </div>

                  {/* Inactive State Content (Vertical Text) */}
                  <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100 delay-200'}`}>
                     <span className="text-[#888] font-semibold text-sm whitespace-nowrap -rotate-90 origin-center tracking-wider group-hover:text-white transition-colors duration-300">
                       {item.label}
                     </span>
                  </div>

                </div>
              </div>
            )
          })}
        </div>
        
        {/* Carousel indicators (static visual only to match screenshot) */}
        <div className="flex items-center gap-2 mt-8">
           {specialists.map((_, i) => (
             <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${active === i ? 'w-6 bg-white' : 'w-1.5 bg-white/20'}`}></div>
           ))}
        </div>

      </div>
    </section>
  )
}
