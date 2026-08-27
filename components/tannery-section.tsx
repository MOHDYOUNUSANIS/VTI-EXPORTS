"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronRight, ChevronLeft, Layers, Flame, Droplet, Sparkles, ShieldAlert, Cpu } from "lucide-react"

const stats = [
  { label: "Daily Production Capacity", value: "25,000+ Sq. Ft" },
  { label: "Number of Tanning Drums", value: "10+ Drums" },
  { label: "Years of Experience", value: "20+ experience" },
  { label: "Export Countries Served", value: "20+ global markets" }
]

const machineryList = [
  {
    id: "01",
    label: "Leather Fleshing / Setting-Out Machine",
    name: "Industrial Leather Fleshing (or Setting-Out) Machine",
    image: "/images/machinery-fleshing.jpg",
    aspectClass: "aspect-[4/3]",
    function: "Used in the early processing stage of leather manufacturing. Its helical/spiral bladed roller rotates against the hide to push outward from the center—effectively stripping away unwanted subcutaneous flesh/fat tissue, removing moisture, flattening wrinkles, and stretching the hide uniform before further tanning."
  },
  {
    id: "02",
    label: "Leather Tanning / Milling Drum",
    name: "Rotary Steel Tanning Drum (Mill)",
    image: "/images/machinery-drum.jpg",
    aspectClass: "aspect-[3/4] max-h-[500px] mx-auto",
    function: "Used for wet-processing and chemical treatment of raw hides. As the heavy cylinder rotates horizontally on its axis, it mechanically agitates the hides inside with tanning agents, dyes, or fatliquors. It is also used for \"dry milling\" to soften and break down stiff leather hides."
  }
]

const showcaseCards = [
  {
    title: "Tannery Drums",
    image: "/images/tannery-drums-showcase-indian.jpg",
    description: "Featuring both traditional wooden drums and modern stainless-steel tanning vessels. These massive drums regulate chemical penetration, temperature, and mechanical action to guarantee uniform wash, tanning, and dyeing operations."
  },
  {
    title: "Raw Material Excellence",
    image: "/images/tannery-raw-materials-indian.jpg",
    description: "We source premium raw hides and wet-blue splits directly from certified suppliers. Our rigorous inspection standards check for density, thickness, and grain purity before processing even begins."
  },
  {
    title: "Bespoke Development",
    image: "/images/tannery-bespoke-indian.jpg",
    description: "Our dedicated R&D lab creates custom leather finishes, bespoke colors, and unique textures tailored to the exact design specifications of our global brand partners."
  }
]

export function TannerySection() {
  const [activeMachinery, setActiveMachinery] = useState(0)

  const handlePrev = () => {
    setActiveMachinery((prev) => (prev === 0 ? machineryList.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveMachinery((prev) => (prev === machineryList.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="tannery" className="bg-[#faf7f2] text-stone-900 px-6 lg:px-12 py-24 lg:py-32 scroll-mt-20 overflow-hidden border-t border-stone-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Intro Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 lg:mb-24">
          <div className="lg:col-span-5">
            <span className="text-xs tracking-[0.3em] uppercase text-[#b8901c] font-semibold mb-3 block font-sans">
              Industrial Heritage
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 leading-tight">
              Crafted in Our Tannery
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-6">
            <p className="text-sm md:text-base text-stone-600 leading-relaxed font-sans max-w-xl">
              &ldquo;Our tannery combines traditional craftsmanship with modern technology to transform carefully selected raw hides into premium-quality leather. Every stage of production is monitored to ensure consistency, durability, and superior finish for global footwear, leather goods, and upholstery industries.&rdquo;
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-24 lg:mb-32">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-stone-200/80 rounded-xl p-6 lg:p-8 flex flex-col justify-between hover:border-[#b8901c]/60 shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <span className="text-xs tracking-wider text-stone-500 font-sans mb-4 block uppercase font-medium">
                {stat.label}
              </span>
              <span className="font-serif text-2xl lg:text-3xl text-[#b8901c] font-bold tracking-tight group-hover:translate-x-1 transition-transform inline-block">
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Machinery Carousel Section */}
        <div className="mb-24 lg:mb-32">
          <div className="mb-12 border-b border-stone-200 pb-6">
            <span className="text-xs tracking-[0.25em] uppercase text-[#b8901c] font-semibold mb-2 block font-sans">
              Machinery & Technology
            </span>
            <h3 className="font-serif text-3xl text-stone-900">Advanced Processing Equipment</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            
            {/* Carousel Images - Left Side */}
            <div className="lg:col-span-6 xl:col-span-7 flex justify-center">
              <div className={`relative w-full max-w-[450px] rounded-2xl overflow-hidden shadow-2xl group border border-stone-200 bg-white transition-all duration-500 ${machineryList[activeMachinery].aspectClass}`}>
                {machineryList.map((machinery, idx) => (
                  <div
                    key={machinery.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      activeMachinery === idx ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                  >
                    <Image
                      src={machinery.image}
                      alt={machinery.name}
                      fill
                      className="object-cover transition-transform hover:scale-102"
                      style={{ transitionDuration: "2000ms" }}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority
                    />
                    {/* Subtle dark overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent pointer-events-none" />
                  </div>
                ))}

                {/* Navigation Arrows */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-stone-900 p-3 rounded-full shadow-lg z-20 transition-all duration-300 hover:scale-110 focus:outline-none border border-stone-200/50 backdrop-blur-sm"
                  aria-label="Previous Machinery"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-stone-900 p-3 rounded-full shadow-lg z-20 transition-all duration-300 hover:scale-110 focus:outline-none border border-stone-200/50 backdrop-blur-sm"
                  aria-label="Next Machinery"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Indicators */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
                  {machineryList.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveMachinery(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        activeMachinery === idx ? "w-8 bg-[#b8901c]" : "w-2.5 bg-white/60 hover:bg-white"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Description Text - Right Side */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between min-h-[320px] transition-all duration-500">
              <div key={activeMachinery} className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-serif text-5xl font-extrabold text-[#b8901c]/10 leading-none">
                    {machineryList[activeMachinery].id}
                  </span>
                  <div className="h-px bg-stone-200 flex-1"></div>
                  <span className="text-[10px] tracking-widest uppercase font-bold text-[#b8901c]">
                    Tannery Equipment
                  </span>
                </div>
                
                <h4 className="font-serif text-2xl md:text-3xl text-stone-900 mb-6 font-bold leading-tight">
                  {machineryList[activeMachinery].name}
                </h4>

                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-wider text-stone-400 font-bold block">
                    Key Function
                  </span>
                  <p className="text-stone-600 font-sans text-sm md:text-base leading-relaxed font-medium bg-white/50 border border-stone-200/40 p-5 rounded-xl">
                    {machineryList[activeMachinery].function}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-stone-200/80 pt-6 mt-8">
                <span className="text-[10px] tracking-widest uppercase text-stone-500 font-sans font-bold">
                  VTI EXPORTS Quality Standard
                </span>
                <span className="text-xs font-semibold text-stone-600">
                  {activeMachinery + 1} of {machineryList.length}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Additional Showcase Cards */}
        <div>
          <div className="text-center mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-[#b8901c] font-semibold mb-3 block font-sans">
              Core Competencies
            </span>
            <h3 className="font-serif text-3xl md:text-4xl text-stone-900">Tannery Showcase</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {showcaseCards.map((card) => (
              <div
                key={card.title}
                className="group relative bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-[#b8901c]/60 hover:shadow-lg transition-all duration-500 flex flex-col shadow-sm"
              >
                <div className="relative aspect-[3/2] overflow-hidden border-b border-stone-100">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-60" />
                </div>
                <div className="p-6 flex-1 flex flex-col gap-3 justify-between">
                  <div>
                    <h4 className="font-serif text-lg text-stone-900 mb-2 group-hover:text-[#b8901c] transition-colors">
                      {card.title}
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed font-sans font-medium">
                      {card.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-stone-100 flex items-center gap-1.5 text-[10px] tracking-widest uppercase text-[#b8901c] font-bold font-sans">
                    <span>VTI EXPORTS Excellence</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
