export default function ShiftSection() {
  const comparisons = [
    {
      yesterday: "Engineers woken at 3 AM to piece together what broke, one dashboard at a time.",
      infravox: "Engineers shouldn't wake up because infrastructure failed."
    },
    {
      yesterday: "Hours of grepping logs, comparing graphs and guessing at the root cause.",
      infravox: "AI understands failures before humans begin investigating."
    },
    {
      yesterday: "Cloud bills that grow quietly until someone finally asks why.",
      infravox: "Every cloud dollar works as hard as your engineering team."
    },
    {
      yesterday: "Security misconfigurations discovered by the breach, not before it.",
      infravox: "Threats are found and closed while they are still theoretical."
    },
    {
      yesterday: "Every deploy carries the quiet fear of becoming the next incident.",
      infravox: "Releases ship with a system that watches, verifies and rolls back for you."
    }
  ];

  return (
    <section className="w-full bg-[#000] relative z-10 font-sans">
      
      <div className="w-full relative">
        
        {/* Track 1: Heading Track (Ends Early to Release) */}
        <div className="absolute top-0 left-0 right-0 z-0" style={{ bottom: '20vh' }}>
          <div className="sticky top-0 w-full bg-[#000] pt-24 pb-12 flex flex-col items-center justify-center text-center px-4">
            <p className="text-[11px] md:text-[13px] font-bold tracking-[0.2em] text-[#888] uppercase font-sans mb-12">
              The Shift
            </p>
            <h2 className="text-[3rem] md:text-[4.5rem] font-bold tracking-tighter text-white leading-[1.1] max-w-4xl mx-auto font-sans">
              The end of <span className="text-white">reactive<br className="hidden md:block"/> infrastructure.</span>
            </h2>
          </div>
        </div>

        {/* Track 2: Cards Track (Goes all the way) */}
        <div className="flex flex-col w-full relative z-10 pt-[350px] pb-[10vh]">
          {comparisons.map((item, i) => (
            <div 
              key={i} 
              className="w-full sticky bg-[#000] font-sans shadow-2xl"
              style={{ 
                top: `calc(350px + ${i * 16}px)`,
                marginBottom: '10vh',
                zIndex: i + 10
              }}
            >
            <div className="w-full max-w-[1000px] mx-auto relative p-8 md:p-10 lg:p-12 flex flex-col md:flex-row items-center overflow-hidden">
              
              {/* Vertical Line */}
              <div className="absolute top-12 bottom-12 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent hidden md:block"></div>

              {/* Left Side (Yesterday) */}
              <div className="flex-1 text-center md:text-right md:pr-16 w-full mb-10 md:mb-0 relative z-10">
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#888] uppercase mb-4 font-sans">Yesterday</p>
                <p className="text-[#a1a1aa] text-lg lg:text-xl leading-relaxed max-w-[400px] ml-auto font-sans">
                  {item.yesterday}
                </p>
              </div>

              {/* Mobile divider line */}
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent md:hidden mb-10"></div>

              {/* Right Side (With Infravox) */}
              <div className="flex-1 text-center md:text-left md:pl-16 w-full relative z-10">
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#ededed] uppercase mb-4 font-sans">With Infravox</p>
                <h3 className="text-white text-xl lg:text-2xl font-medium leading-tight max-w-[400px] font-sans">
                  {item.infravox}
                </h3>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
    </section>
  )
}
