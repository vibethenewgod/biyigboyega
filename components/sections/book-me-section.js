import { ArrowUpRight } from "lucide-react"

export default function BookMeSection() {
  return (
    <section className="bg-black py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Main Content */}
        <div className="space-y-8">
          <h2 className="text-4xl font-light text-white tracking-wide">
            Let's Create Something
            <span className="block text-gray-400 mt-2">Beautiful Together</span>
          </h2>

          <div className="w-12 h-px bg-white mx-auto"></div>

          <p className="text-gray-300 text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Ready to tell your story? I'd love to hear about your vision and discuss how we can bring it to life.
          </p>

          {/* CTA Button */}
          <div className="pt-6">
            <button className="group inline-flex items-center gap-3 bg-white text-black px-8 py-4 hover:bg-gray-100 transition-all duration-300">
              <span className="text-sm uppercase tracking-wider font-light">Book a Session</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>

          {/* Subtle additional info */}
          <p className="text-gray-500 text-sm font-light pt-4">Available for bookings worldwide</p>
        </div>
      </div>
    </section>
  )
}
