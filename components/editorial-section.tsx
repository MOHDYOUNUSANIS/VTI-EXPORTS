"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react"

const machineryList = [
  {
    id: "01",
    label: "Tanning & Dry Milling Drum",
    name: "Rotary Tanning / Milling Drum",
    image: "/images/mfg-drum.jpg",
    aspectClass: "aspect-[3/4] max-h-[550px] mx-auto",
    function: "Used for chemical tanning, dyeing, and fatliquoring of wet hides, or for \"dry milling\" to mechanically tumble and soften finished leather hides."
  },
  {
    id: "02",
    label: "Automatic Leather Spray Coating Line",
    name: "Automated Leather Spray Machine (with Conveyor & Drying Tunnel)",
    image: "/images/mfg-spray-2.jpg",
    aspectClass: "aspect-[3/4] max-h-[550px] mx-auto",
    function: "Applies an even coat of dyes, topcoats, or protective finishes onto the leather surface via automated spray heads while conveying hides across a non-stick wire bed into a drying zone."
  },
  {
    id: "03",
    label: "Leather Surface Measuring Machine",
    name: "Electronic Leather Surface Measuring Machine",
    image: "/images/mfg-measure.jpg",
    aspectClass: "aspect-[3/4] max-h-[550px] mx-auto",
    function: "Uses a wire cord conveyor and an overhead bank of optical/infrared sensors to scan and digitally calculate the exact total square footage or surface area of irregular hides for pricing and inventory."
  },
  {
    id: "04",
    label: "Hydraulic Embossing & Plating Press",
    name: "Heavy-Duty Hydraulic Leather Press",
    image: "/images/mfg-press.jpg",
    aspectClass: "aspect-[3/4] max-h-[550px] mx-auto",
    function: "Uses high pressure and heat to smooth out hides (plating) or transfer specific grain textures, patterns, and brand logos directly onto the leather surface (embossing)."
  },
  {
    id: "05",
    label: "Rotopia Roller Coater",
    name: "Rotopia Roller Coater",
    image: "/images/mfg-rotopia.jpg",
    aspectClass: "aspect-[3/4] max-h-[550px] mx-auto",
    function: "Applies precise liquid coatings, oils, or waxes onto the hide via rotating cylinders, or heat-irons the leather surface to create a smooth, glossy finish."
  },
  {
    id: "06",
    label: "T4 Through-Feed Vibration Staking Machine",
    name: "T4 Through-Feed Vibration Staking Machine",
    image: "/images/mfg-ape.jpg",
    aspectClass: "aspect-[3/4] max-h-[550px] mx-auto",
    function: "T4 Through-Feed Vibration Staking Machine mechanically softens stiff, dried leather by transporting hides through vibrating heads via conveyor belts. Its rapid flexing and kneading action breaks internal rigid fiber bonds to restore uniform suppleness and temper across the entire hide."
  }
]

export function EditorialSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? machineryList.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === machineryList.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="manufacturing" className="bg-stone-950 text-stone-100 px-6 lg:px-12 py-24 lg:py-32 scroll-mt-20 overflow-hidden border-t border-stone-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-16 border-b border-stone-800 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-[#b8901c] font-semibold mb-3 block font-sans">
              Manufacturing Unit
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
              State-of-the-Art Facility
            </h2>
          </div>
          <p className="text-stone-400 font-sans text-xs md:text-sm max-w-md leading-relaxed">
            Equipped with advanced European machinery, our production line guarantees microscopic precision, processing efficiency, and consistent finish grading.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch">
          
          {/* Left Panel: Navigation List (1/3 Width on Desktop) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-3 order-2 lg:order-1">
            <div className="space-y-2">
              <span className="text-[10px] tracking-[0.2em] uppercase text-stone-500 font-bold block mb-3 font-sans">
                Select Equipment
              </span>
              <div className="space-y-2 max-h-[420px] overflow-y-auto pr-2 custom-scrollbar">
                {machineryList.map((machinery, idx) => (
                  <button
                    key={machinery.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 border flex items-center gap-4 ${
                      activeIndex === idx
                        ? "bg-stone-900 border-[#b8901c]/60 shadow-lg text-white translate-x-2"
                        : "bg-stone-900/20 border-stone-800/40 hover:bg-stone-900/60 hover:border-stone-800 text-stone-400 hover:text-stone-200"
                    }`}
                  >
                    <span className={`font-serif text-sm font-bold ${activeIndex === idx ? "text-[#b8901c]" : "text-stone-600"}`}>
                      {machinery.id}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider font-sans line-clamp-1">
                      {machinery.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Summary / Compliance Info */}
            <div className="pt-6 border-t border-stone-900 hidden lg:block">
              <div className="flex items-center gap-3 bg-stone-900/40 border border-stone-800 p-4 rounded-xl">
                <ShieldCheck className="h-5 w-5 text-[#b8901c] shrink-0" />
                <p className="text-[11px] text-stone-400 font-sans leading-relaxed">
                  All systems certified for environmental compliance and operational safety standard regulations.
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel: Image Carousel & Details (2/3 Width on Desktop) */}
          <div className="lg:col-span-8 flex flex-col gap-8 order-1 lg:order-2 items-center lg:items-start">
            
            {/* Image Slider Wrapper */}
            <div className={`relative w-full max-w-[450px] rounded-2xl overflow-hidden shadow-2xl border border-stone-800 bg-stone-900/50 group transition-all duration-500 ${machineryList[activeIndex].aspectClass}`}>
              {machineryList.map((machinery, idx) => (
                <div
                  key={machinery.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    activeIndex === idx ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                >
                  <Image
                    src={machinery.image}
                    alt={machinery.name}
                    fill
                    className="object-cover transition-transform hover:scale-102"
                    style={{ transitionDuration: "2000ms" }}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    priority
                  />
                  {/* Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/20 via-transparent to-transparent pointer-events-none opacity-40" />
                </div>
              ))}

              {/* Prev / Next controls */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-stone-950/80 hover:bg-stone-950 text-white p-3 rounded-full shadow-md z-20 transition-all duration-300 hover:scale-110 border border-stone-800/50 backdrop-blur-sm"
                aria-label="Previous machinery slide"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-stone-950/80 hover:bg-stone-950 text-white p-3 rounded-full shadow-md z-20 transition-all duration-300 hover:scale-110 border border-stone-800/50 backdrop-blur-sm"
                aria-label="Next machinery slide"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Slide Indicators */}
              <div className="absolute bottom-6 left-6 flex gap-2 z-20">
                {machineryList.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeIndex === idx ? "w-8 bg-[#b8901c]" : "w-2.5 bg-white/40 hover:bg-white"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Slide Information */}
            <div key={activeIndex} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-serif text-3xl font-extrabold text-[#b8901c] leading-none">
                  {machineryList[activeIndex].id}
                </span>
                <div className="h-px bg-stone-800 flex-1"></div>
                <span className="text-[10px] tracking-widest uppercase font-bold text-stone-500">
                  Equipment Specification
                </span>
              </div>

              <h4 className="font-serif text-2xl md:text-3xl text-white mb-4 font-bold leading-snug">
                {machineryList[activeIndex].name}
              </h4>

              <div className="space-y-3 bg-stone-900/40 border border-stone-800 p-5 rounded-2xl">
                <span className="text-[10px] uppercase tracking-wider text-stone-500 font-bold block">
                  Operational Function
                </span>
                <p className="text-stone-300 font-sans text-sm md:text-base leading-relaxed">
                  {machineryList[activeIndex].function}
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
