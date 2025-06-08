"use client"

import { Camera, Code, Palette, ArrowUpRight } from "lucide-react"
import { useEffect, useRef } from "react"
import Image from "next/image"

export default function AboutSection() {
  const iconRef1 = useRef(null)
  const iconRef2 = useRef(null)
  const iconRef3 = useRef(null)

  useEffect(() => {
    const animateIcons = () => {
      const icons = [iconRef1.current, iconRef2.current, iconRef3.current]

      icons.forEach((icon, index) => {
        if (!icon) return

        const radius = 10 + index * 5
        const speed = 0.0005 + index * 0.0001
        const delay = index * 2000

        const animate = (timestamp) => {
          const adjustedTime = timestamp + delay
          const x = Math.sin(adjustedTime * speed) * radius
          const y = Math.cos(adjustedTime * speed) * radius

          icon.style.transform = `translate(${x}px, ${y}px)`
          requestAnimationFrame(animate)
        }

        requestAnimationFrame(animate)
      })
    }

    animateIcons()
  }, [])

  return (
    <section className="bg-white py-16 lg:py-24 min-h-screen relative overflow-hidden">
      {/* Background subtle gold accents */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-500/5 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 right-20 w-48 h-48 bg-amber-500/5 rounded-full blur-xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-4 items-center">
          {/* Left side - Content */}
          <div className="space-y-6 text-center lg:text-left">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-snug">
                Biyi
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-800">
                  Gboyega
                </span>
              </h1>
            </div>

            {/* Title without background */}
            <div>
              <p className="text-xl text-gray-800 font-semibold">Founder & Creative Director</p>
              <p className="text-amber-600 text-base">Biyi Gboyega Photography</p>
            </div>

            {/* Call to action */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <button className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 group hover:from-amber-500 hover:to-amber-600 text-base">
                View My Work
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </button>
              <button className="border border-amber-600 text-amber-700 px-6 py-3 rounded-full font-semibold hover:bg-amber-50 transition-all duration-300 text-base">
                Get Familiar
              </button>
            </div>

            {/* Stats */}
            <div className="flex justify-center lg:justify-start gap-6 pt-6 border-t border-amber-200 pt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">50+</p>
                <p className="text-gray-600 text-sm">Projects</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">3+</p>
                <p className="text-gray-600 text-sm">Years</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">∞</p>
                <p className="text-gray-600 text-sm">Stories</p>
              </div>
            </div>
          </div>

          {/* Right side - Image and floating icons */}
          <div className="relative">
            <div className="relative w-[32rem] h-[32rem] mx-auto lg:mx-0">
              {/* Rings */}
              <div className="absolute -inset-4 border border-amber-400/30 rounded-full"></div>
              <div className="absolute -inset-8 border border-amber-300/20 rounded-full"></div>

              {/* Main image */}
              <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center">
                <Image
                  src="/aboutimage/img1.jpg"
                  alt="Biyi Gboyega Portrait"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating icons */}
              <div
                ref={iconRef1}
                className="absolute top-0 right-0 bg-gradient-to-r from-amber-600 to-amber-700 text-white p-3 rounded-full shadow-lg"
              >
                <Camera className="w-5 h-5" />
              </div>
              <div
                ref={iconRef2}
                className="absolute bottom-0 left-0 bg-gradient-to-r from-amber-600 to-amber-700 text-white p-3 rounded-full shadow-lg"
              >
                <Palette className="w-5 h-5" />
              </div>
              <div
                ref={iconRef3}
                className="absolute top-1/2 right-0 bg-gradient-to-r from-amber-600 to-amber-700 text-white p-3 rounded-full shadow-lg"
              >
                <Code className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
