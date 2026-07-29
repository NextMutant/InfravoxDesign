"use client"
import { useEffect, useRef, useState } from "react"

function AnimatedNumber({ value }: { value: string }) {
  const [count, setCount] = useState("0");
  const nodeRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const match = value.match(/^([\d.]+)(.*)$/);
    if (!match) {
      setCount(value);
      return;
    }
    
    const targetNum = parseFloat(match[1]);
    const suffix = match[2];
    const isFloat = match[1].includes(".");
    
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const duration = 2000;
        const startTime = performance.now();
        
        const update = (currentTime: number) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // easeOutExpo
          const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          
          const current = targetNum * easeProgress;
          if (isFloat) {
            setCount(current.toFixed(2) + suffix);
          } else {
            setCount(Math.round(current).toString() + suffix);
          }
          
          if (progress < 1) {
            requestAnimationFrame(update);
          }
        };
        requestAnimationFrame(update);
        observer.disconnect();
      }
    });
    
    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }
    
    return () => observer.disconnect();
  }, [value]);

  return <span ref={nodeRef}>{count}</span>
}

export default function SecuritySection() {
  const badges = [
    "SOC 2",
    "ISO 27001",
    "HIPAA",
    "PCI DSS",
    "CIS",
    "Encryption",
    "RBAC",
    "Audit Logs",
    "Private Deployment"
  ]

  const metrics = [
    { value: "99.99%", label: "Platform Uptime" },
    { value: "130s", label: "Average MTTR" },
    { value: "24/7", label: "AI Operations" },
    { value: "Enterprise", label: "Security Ready" }
  ]

  return (
    <section className="w-full relative z-10 py-32 flex flex-col items-center justify-center font-sans overflow-hidden">
      
      {/* Header */}
      <div className="text-center px-4 relative z-10 mb-16">
        <p className="text-[11px] md:text-[13px] font-bold tracking-[0.2em] text-[#888] uppercase mb-6 font-sans">
          Security & Compliance
        </p>
        <h2 className="text-[3rem] md:text-[4rem] lg:text-[4.5rem] font-bold tracking-tighter text-white leading-[1.1] max-w-4xl mx-auto font-sans">
          Enterprise-grade. <span className="text-[#a1a1aa]">Audit-ready.</span>
        </h2>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-[900px] px-4 relative z-10 mb-32">
        {badges.map((badge, i) => (
          <div 
            key={i} 
            className="flex items-center gap-2 px-2 py-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white opacity-80" />
            <span className="text-[#ededed] text-sm md:text-base font-medium tracking-wide font-sans">{badge}</span>
          </div>
        ))}
      </div>

      {/* Metrics */}
      <div className="w-full max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 px-4 relative z-10">
        {metrics.map((metric, i) => (
          <div key={i} className="flex flex-col items-center text-center">
            <h3 className="text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem] font-bold tracking-tighter text-white leading-none mb-4 font-sans">
              <AnimatedNumber value={metric.value} />
            </h3>
            <p className="text-[#888] text-sm md:text-base font-medium font-sans">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

    </section>
  )
}
