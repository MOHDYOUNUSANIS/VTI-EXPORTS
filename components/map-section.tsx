"use client"

export function MapSection() {
  return (
    <section className="w-full bg-stone-900 text-stone-100 px-6 lg:px-12 py-24 lg:py-32 border-t border-stone-800">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 border-b border-stone-800 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="text-xs tracking-[0.25em] uppercase text-[#b8901c] font-semibold mb-2 block font-sans">
              Our Location
            </span>
            <h3 className="font-serif text-3xl md:text-4xl text-white">Visit Our Heritage House</h3>
          </div>
          <p className="text-stone-400 font-sans text-xs md:text-sm max-w-md">
            PLOT NO. 27,28,88/74 , Hindustan Compound Jajmau Kanpur-208010
          </p>
        </div>
        <div className="relative w-full aspect-[21/9] min-h-[350px] md:min-h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-stone-800 bg-stone-950">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d903.9345761380958!2d80.4051366413101!3d26.429619828482846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c40fe8b83f8cb%3A0x1b603d6bbbb38de3!2sVTI%20Exports%2C%20Tannery%20Town%2C%20J%20K%20Puri%2C%20Kanpur%2C%20Uttar%20Pradesh%20208010!5e0!3m2!1sen!2sin!4v1785577630633!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="filter invert-[90%] hue-rotate-180 brightness-95 contrast-90 hover:filter-none transition-all duration-700"
          ></iframe>
        </div>
      </div>
    </section>
  )
}
