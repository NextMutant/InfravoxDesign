"use client"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Copy, Triangle, ChevronDown, Cloud, Hexagon, LifeBuoy, Blocks, Sparkles, TrendingUp, Zap } from "lucide-react"
import anime from "animejs"
import BackgroundAnimation from "@/components/BackgroundAnimation"
import CodeSection from "@/components/CodeSection"
import { HexagonLogo } from "@/components/HexagonLogo"
import SpecialistsSection from "@/components/SpecialistsSection"
import ObservabilitySection from "@/components/ObservabilitySection"
import IntegrationSection from "@/components/IntegrationSection"
import ShiftSection from "@/components/ShiftSection"
import SecuritySection from "@/components/SecuritySection"

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
       const elements = containerRef.current.querySelectorAll('.animate-item');
       anime({
         targets: elements,
         translateY: [20, 0],
         opacity: [0, 1],
         duration: 800,
         delay: anime.stagger(150),
         easing: 'easeOutExpo'
       });
    }

    const handleScroll = () => {
      const logos = document.getElementById('logos-section');
      if (logos) {
        // Fade out quickly within the first 150px of scrolling
        const opacity = Math.max(0, 1 - window.scrollY / 150);
        logos.style.opacity = opacity.toString();
        logos.style.pointerEvents = opacity === 0 ? 'none' : 'auto';
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  return (
    <div className="bg-[#000] text-[#ededed] font-sans selection:bg-white/30" ref={containerRef}>
      
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 animate-item max-w-[1440px] mx-auto w-full flex items-center justify-between px-8 lg:px-4 py-5 bg-black/30 backdrop-blur-md">
        <div className="flex items-center gap-10">
          <HexagonLogo className="w-7 h-7 text-white" />
          <div className="hidden md:flex items-center gap-7 text-[14px] text-[#a1a1aa] font-medium">
            <button className="flex items-center gap-1.5 hover:text-white transition-colors">Products <ChevronDown className="w-3.5 h-3.5" /></button>
            <button className="flex items-center gap-1.5 hover:text-white transition-colors">Platform <ChevronDown className="w-3.5 h-3.5" /></button>
            <a href="#" className="hover:text-white transition-colors">Security</a>
            <a href="#" className="hover:text-white transition-colors">Company</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden sm:block px-4 py-2 text-sm font-medium border border-white/10 rounded-lg hover:bg-white/5 transition-colors">
            Sign In
          </button>
          <button className="hidden sm:block px-4 py-2 text-sm font-medium border border-white/10 rounded-lg hover:bg-white/5 transition-colors">
            Book Demo
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 overflow-hidden ml-2 cursor-pointer flex-shrink-0">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </nav>

      {/* Hero Wrapper */}
      <div className="relative min-h-screen flex flex-col overflow-hidden pt-[80px]">
        <BackgroundAnimation />
        
        <div className="relative z-10 flex flex-col flex-1">

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-8 lg:px-4 py-8 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12">
        
        {/* Left Side */}
        <div className="flex-1 space-y-4 w-full max-w-[650px]">
          <div className="animate-item inline-block relative mb-2">
             <div className="px-6 py-2.5 rounded-2xl border border-white/10 bg-[#1f1f1f] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                <span className="text-[3.5rem] md:text-[4rem] font-mono text-[#888] tracking-[-0.08em] [word-spacing:-0.15em] leading-none">&ldquo;AI Operating&rdquo;</span>
             </div>
          </div>
          <h1 className="animate-item text-[3.5rem] md:text-[4.5rem] lg:text-[5rem] font-semibold tracking-[-0.06em] [word-spacing:-0.1em] leading-[0.95] text-white">
            System for Cloud Infrastructure
          </h1>
        </div>

        {/* Right Side */}
        <div className="flex-1 lg:max-w-[450px] w-full lg:-ml-12 space-y-8">
          <p className="animate-item text-lg text-[#a1a1aa] leading-relaxed font-medium">
            Monitor, secure, optimize and autonomously operate AWS, Azure, Google Cloud and Kubernetes.
          </p>
          <div className="animate-item flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <button className="flex items-center justify-center gap-2 px-6 py-2.5 bg-white text-black rounded-full font-semibold hover:bg-neutral-200 transition-colors whitespace-nowrap text-[15px] w-full sm:w-auto h-11">
              Book Demo <ArrowUpRight className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-center gap-2 px-6 py-2.5 bg-[#0a0a0a] border border-white/10 rounded-full font-medium text-[#ededed] hover:border-white/20 hover:bg-white/5 transition-colors whitespace-nowrap text-[15px] w-full sm:w-auto h-11">
              Explore Platform
            </button>
          </div>
        </div>

      </main>

      {/* Logos Section */}
      <div id="logos-section" className="animate-item w-full pt-8 pb-4 mt-auto transition-opacity duration-75">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-4 w-full">
           <div className="flex items-center justify-between w-full opacity-70 text-white text-xs sm:text-sm md:text-base lg:text-xl gap-4 overflow-hidden">
              <span className="text-[#888] font-bold text-xs uppercase tracking-widest whitespace-nowrap mr-2 lg:mr-4">Trusted by</span>
              <span className="flex items-center gap-2 font-semibold tracking-tight whitespace-nowrap"><Cloud className="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" /> AWS</span>
              <span className="flex items-center gap-2 font-semibold tracking-tight whitespace-nowrap"><Triangle className="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" /> Azure</span>
              <span className="flex items-center gap-2 font-semibold tracking-tight whitespace-nowrap"><Hexagon className="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" /> Google Cloud</span>
              <span className="flex items-center gap-2 font-semibold tracking-tight whitespace-nowrap"><LifeBuoy className="w-4 h-4 lg:w-5 lg:h-5" /> Kubernetes</span>
              <span className="flex items-center gap-2 font-semibold tracking-tight whitespace-nowrap"><Blocks className="w-4 h-4 lg:w-5 lg:h-5" /> CNCF</span>
              <span className="flex items-center gap-2 font-semibold tracking-tight whitespace-nowrap"><Sparkles className="w-4 h-4 lg:w-5 lg:h-5" /> NeomaAi</span>
              <span className="flex items-center gap-2 font-semibold tracking-tight whitespace-nowrap"><TrendingUp className="w-4 h-4 lg:w-5 lg:h-5" /> Raisemoney</span>
              <span className="flex items-center gap-2 font-semibold tracking-tight whitespace-nowrap"><Zap className="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" /> LvlUp</span>
           </div>
        </div>
      </div>

      </div>
      </div>

      {/* Code Section */}
      <CodeSection />

      {/* Observability Section */}
      <ObservabilitySection />

      {/* Specialists Section */}
      <SpecialistsSection />
      <IntegrationSection />
      <ShiftSection />
      <SecuritySection />

    </div>
  )
}
