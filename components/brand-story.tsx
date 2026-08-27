"use client"

import Image from "next/image"
import { Building2, ShieldCheck, Globe, User, Phone, Mail, MapPin, Award } from "lucide-react"

const strengths = [
  {
    title: "Production Capacity",
    value: "400,000 sq. ft.",
    description: "of finished leather per month processed in our modern, fully integrated tannery."
  }
]

const products = [
  {
    type: "Cow Leather",
    finishes: "Nubuck, Waxy, Crust, Pull-up, Tumbled, Thunder, Milled, NDM / PDM / DDM, Nappa, Softy, and more."
  },
  {
    type: "Goat Leather",
    finishes: "Milled, Crunch, Nubuck, Tumbled, and Lining leather."
  },
  {
    type: "Buff (Buffalo) Leather",
    finishes: "Nubuck, Waxy Pull-up, Crunch, Burnish, Power Burnish, Corrected Grain (C.G), Zug Grain, Baton, and Waterproof Leech."
  },
  {
    type: "Harness Leather",
    finishes: "Specialized Cow & Buffalo harness leather designed for belts and saddlery."
  }
]

const compliance = [
  "Pollution Control Board Approvals (Sustainable and compliant waste processing)"
]

export function BrandStory() {
  return (
    <section id="about" className="px-6 lg:px-12 py-24 lg:py-32 bg-stone-50 text-stone-900 border-t border-stone-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-24">
          <div className="lg:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border border-stone-200 bg-white">
            <Image
              src="/images/tannery-raw-materials-indian.jpg"
              alt="Indian style leather manufacturing unit"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs tracking-[0.3em] uppercase text-[#b8901c] font-semibold mb-4 block font-sans">
              Company Profile
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 leading-tight mb-8">
              VTI EXPORTS
            </h2>
            <div className="space-y-6 text-stone-600 font-sans text-base leading-relaxed">
              <p>
                Established in the late 2000s, <strong>VTI EXPORTS</strong> is a premier, fully integrated leather manufacturing unit based in <strong>Jajmau, Kanpur</strong>—the renowned leather capital of India.
              </p>
              <p>
                We specialize in producing high-quality, fancy finish leathers tailored to the dynamic needs of global footwear, leather goods, saddlery, and accessories industries.
              </p>
              <p>
                Our manufacturing legacy is built on a foundation of selecting only the finest raw hides, which are then processed using state-of-the-art drumming, fleshing, shaving, and vacuum drying technologies. This ensures that every single square foot of finished leather meets international standards of tensile strength, grain uniformity, and color fastness. By combining age-old tanning expertise with modern chemical management, we achieve unique finishes that satisfy the stringent quality criteria of major European and American luxury brands.
              </p>
              <p>
                From premium cow waxy, nubuck, softy, and milled variants to specialized goat oily suede and buffalo correct grain finishes, our versatile product line spans applications in fashion footwear, high-durability saddlery, premium apparel, and sophisticated upholstery. We remain committed to continuous innovation, upgrading our machinery regularly, and adopting cleaner manufacturing protocols, ensuring that we remain a trusted, long-term supply partner for global leather houses.
              </p>
            </div>

            {/* Core Strengths & Infrastructure */}
            <div className="grid grid-cols-1 gap-6 mt-12 pt-12 border-t border-stone-200">
              {strengths.map((item) => (
                <div key={item.title} className="bg-white border border-stone-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow max-w-md">
                  <span className="text-[10px] tracking-widest uppercase text-stone-400 font-bold block mb-2">
                    {item.title}
                  </span>
                  <span className="font-serif text-2xl lg:text-3xl text-[#b8901c] font-bold block mb-2">
                    {item.value}
                  </span>
                  <p className="text-xs text-stone-500 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Range Table */}
        <div className="mb-24 bg-white border border-stone-200 rounded-2xl p-6 lg:p-8 shadow-sm">
          <div className="mb-8 border-b border-stone-100 pb-5">
            <span className="text-[10px] tracking-widest uppercase text-[#b8901c] font-bold block mb-2">
              Comprehensive Selection
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-stone-900">Product Range & Finishes</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-stone-400 uppercase tracking-wider text-[10px] font-bold">
                  <th className="pb-4 w-1/4">Leather Type</th>
                  <th className="pb-4 w-3/4">Available Finishes & Variants</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {products.map((product) => (
                  <tr key={product.type} className="hover:bg-stone-50/50 transition-colors">
                    <td className="py-5 pr-4 font-serif text-base text-stone-900 font-semibold align-top">
                      {product.type}
                    </td>
                    <td className="py-5 text-stone-600 leading-relaxed font-medium align-top">
                      {product.finishes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Compliance & Market Reach */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          
          {/* Compliance & Standards */}
          <div className="bg-white border border-stone-200 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="h-6 w-6 text-[#b8901c]" />
                <h4 className="font-serif text-xl text-stone-900 font-bold">Compliance & Standards</h4>
              </div>
              <p className="text-xs text-stone-500 font-sans leading-relaxed mb-6">
                Operating responsibly and ethically is central to our business. VTI EXPORTS is fully compliant with all local and national industrial regulations:
              </p>
              <ul className="space-y-3.5">
                {compliance.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#b8901c] mt-2 shrink-0" />
                    <span className="text-xs text-stone-600 font-sans font-semibold leading-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Market Reach */}
          <div className="bg-white border border-stone-200 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Globe className="h-6 w-6 text-[#b8901c]" />
                <h4 className="font-serif text-xl text-stone-900 font-bold">Market Reach</h4>
              </div>
              <p className="text-sm text-stone-600 font-sans leading-relaxed mb-6">
                Over nearly two decades, <strong>VTI EXPORTS</strong> has built a strong reputation as a trusted vendor to top domestic manufacturing hubs—including <strong>Agra, Kolkata, Mumbai, and Delhi</strong>—as well as leading international footwear exporters.
              </p>
            </div>
            <div className="pt-6 border-t border-stone-100 flex items-center gap-1.5 text-[10px] tracking-widest uppercase text-stone-400 font-bold">
              <span>Verified Supplier Status</span>
            </div>
          </div>

        </div>

        {/* Get in Touch Card */}
        <div className="bg-[#faf7f2] border border-[#b8901c]/20 rounded-2xl p-6 lg:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-1">
              <span className="text-[10px] tracking-widest uppercase text-[#b8901c] font-bold block mb-2">
                Get in Touch
              </span>
              <h4 className="font-serif text-2xl text-stone-900 font-bold mb-4">
                Partner With Us
              </h4>
              <p className="text-xs text-stone-500 font-sans leading-relaxed">
                We are eager to build new long-term business partnerships and welcome inquiries for physical samples, technical specifications, and competitive price quotes.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 pl-0 lg:pl-12 border-l-0 lg:border-l border-stone-200">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-[#b8901c] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] tracking-widest uppercase text-stone-400 font-bold block">
                      Contact Person
                    </span>
                    <span className="text-xs text-stone-900 font-sans font-bold">
                      Anis Ahmad
                    </span>
                    <span className="text-[10px] text-stone-500 block font-sans font-semibold">
                      (CEO, Tannery Division)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#b8901c] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] tracking-widest uppercase text-stone-400 font-bold block">
                      Registered Address
                    </span>
                    <p className="text-xs text-stone-900 font-sans font-semibold leading-relaxed">
                      Unit 1, Plot No. 27, 28, 88/74, Hindustan Compound, Jajmau, Kanpur, Uttar Pradesh &mdash; 208010, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#b8901c] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] tracking-widest uppercase text-stone-400 font-bold block">
                      Email Inquiries
                    </span>
                    <a href="mailto:vtiexports@gmail.com" className="text-xs text-[#b8901c] font-sans font-bold hover:underline">
                      vtiexports@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#b8901c] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] tracking-widest uppercase text-stone-400 font-bold block">
                      Direct Hotline
                    </span>
                    <a href="tel:+918576010070" className="text-xs text-stone-900 font-sans font-bold hover:underline">
                      +91 8576010070
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
