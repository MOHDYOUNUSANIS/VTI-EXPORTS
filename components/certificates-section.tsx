import Image from "next/image"

export function CertificatesSection() {
  return (
    <section id="certificates" className="bg-[#fcfaf7] text-stone-900 px-6 lg:px-12 py-24 lg:py-32 scroll-mt-20 border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-24">
          <span className="text-xs tracking-[0.3em] uppercase text-[#b8901c] font-semibold mb-3 block font-sans">
            Compliance & Excellence
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 leading-tight mb-6">
            Our Certificate
          </h2>
          <p className="text-sm md:text-base text-stone-600 leading-relaxed font-sans font-medium">
            VTI EXPORTS operates under strict national and international standards to ensure ethical practices, quality consistency, and eco-friendly manufacturing at every stage of production.
          </p>
        </div>

        {/* Featured Certificate Section */}
        <div className="bg-white border border-stone-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-[10px] tracking-widest uppercase text-stone-400 font-sans font-bold">
              National Patent & Eco-Innovation
            </span>
            <h3 className="font-serif text-3xl text-stone-900 leading-tight">
              Waterless Chrome Tanning Technology
            </h3>
            <p className="text-xs text-stone-500 font-sans font-semibold">
              Licensed by CSIR - Central Leather Research Institute (Council of Scientific & Industrial Research)
            </p>
            <p className="text-sm text-stone-650 leading-relaxed font-sans font-medium">
              VTI EXPORTS has been officially licensed by the prestigious Central Leather Research Institute (CLRI) for the use of "Waterless Chrome Tanning Technology" (Indian Patent No: 201611009091, License No: WCTT2016076). This cutting-edge eco-friendly technology completely eliminates wastewater discharge during chrome tanning, reinforcing our commitment to zero-liquid discharge and sustainable manufacturing.
            </p>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 border-t border-stone-100 pt-6">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-stone-400 font-sans font-bold block">License No</span>
                <span className="text-xs font-semibold text-stone-850 font-sans">WCTT2016076</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-stone-400 font-sans font-bold block">Patent No</span>
                <span className="text-xs font-semibold text-stone-850 font-sans">201611009091</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-stone-400 font-sans font-bold block">Issue Date</span>
                <span className="text-xs font-semibold text-stone-850 font-sans">March 1, 2020</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-stone-400 font-sans font-bold block">Authority</span>
                <span className="text-xs font-semibold text-stone-855 font-sans">CSIR - CLRI, Adyar, Chennai</span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 w-full flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-[4/3] sm:aspect-square md:aspect-[4/3] lg:aspect-square bg-[#faf7f2] rounded-xl border border-stone-200 shadow-lg overflow-hidden p-2.5 group">
              <div className="relative w-full h-full overflow-hidden rounded-lg">
                <Image
                  src="/images/waterless-tanning-certificate.png"
                  alt="CSIR Waterless Chrome Tanning Technology Certificate"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 30vw"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
