"use client"

import { ArrowUpRight } from "lucide-react"

export default function PortfolioSection() {
  const portfolioItems = [
    {
      title: "Wedding",
      description: "Timeless documentation of your most sacred moments",
      imagePath: "/wedding-portfolio.jpg",
    },
    {
      title: "Engagement",
      description: "Intimate storytelling of your beginning chapter",
      imagePath: "/engagement-portfolio.jpg",
    },
    {
      title: "Lifestyle",
      description: "Authentic capture of your everyday elegance",
      imagePath: "/lifestyle-portfolio.jpg",
    },
  ]

  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl font-light text-black mb-4 tracking-wide">Portfolio</h2>
          <div className="w-12 h-px bg-black mb-8"></div>
          <p className="text-gray-600 text-lg leading-relaxed max-w-2xl font-light">
            Years of dedication to capturing authentic moments across weddings, engagements, and lifestyle photography.
            Each frame preserves genuine emotion and timeless beauty.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              {/* Image Container */}
              <div className="relative mb-6 overflow-hidden">
                <div className="aspect-[4/5] bg-gray-100 relative">
                  {/* Image Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <div className="text-2xl mb-2">○</div>
                      <p className="text-xs uppercase tracking-wider">{item.title}</p>
                    </div>
                  </div>

                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-700"></div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-light text-black tracking-wide">{item.title}</h3>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>
                <p className="text-gray-500 text-sm leading-relaxed font-light">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-20 pt-12 border-t border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-gray-600 font-light">Explore our complete collection of work</p>
            </div>
            <button className="group inline-flex items-center gap-2 text-black hover:text-gray-600 transition-colors duration-300">
              <span className="text-sm uppercase tracking-wider font-light">View All Work</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
