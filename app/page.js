"use client"

import Image from "next/image"
import Link from "next/link"
import { Moon, ArrowRight, Instagram, Facebook, Twitter } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import AboutSection from "@/components/sections/about-section"
import PortfolioSection from "@/components/sections/portfolio-section"
import BookMeSection from "@/components/sections/book-me-section"
import Footer from "@/components/sections/footer"



const carouselImages = [
  "/carousel/image1.jpg",
  "/carousel/image2.jpg",
  "/carousel/image3.jpg",
  "/carousel/image4.jpg",
]

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showContent, setShowContent] = useState(false)
  const [showCarousel, setShowCarousel] = useState(false)
  const [textVisible, setTextVisible] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setTextVisible(true), 500)
    const timer2 = setTimeout(() => setShowCarousel(true), 2500)
    const timer3 = setTimeout(() => setShowContent(true), 3000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  useEffect(() => {
    if (!showCarousel) return

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % carouselImages.length)
    }, 10000)

    return () => clearInterval(interval)
  }, [showCarousel])

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Initial Black Background */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-1000 z-0 ${
          showCarousel ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Carousel Background */}
      <div
        className={`absolute inset-0 z-0 transition-opacity duration-1000 ${
          showCarousel ? "opacity-100" : "opacity-0"
        }`}
      >
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1500 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="relative w-full h-screen">
              <Image
                src={image || "/placeholder.svg"}
                alt={`Carousel image ${index + 1}`}
                layout="fill"
                objectFit="cover"
                className="transition-opacity duration-1000"
                priority={index === 0}
                quality={90}
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black opacity-60" />
            </div>
          </div>
        ))}
      </div>

      {/* Header */}
      <header
        className={`relative z-10 transition-all duration-1000 backdrop-blur-md ${
          showContent
            ? "bg-white/20 border-b border-white/10 shadow-md translate-y-0 opacity-100"
            : "bg-transparent -translate-y-full opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-script text-white">biyi</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
              {["home", "about us", "portfolio", "contact us", "shop"].map((text, i) => (
                <Link
                  key={i}
                  href={`/${text === "home" ? "" : text.replace(/\s+/g, '')}`}
                  className="text-white hover:text-white/70 font-medium transition-colors cursor-pointer text-sm"
                >
                  {text}
                </Link>
              ))}
            </nav>

            <div className="flex items-center space-x-3">
              <div className="hidden md:flex items-center space-x-2">
                <Link href="https://instagram.com" className="p-2 rounded-full hover:bg-white/10 transition-colors">
                  <Instagram className="h-4 w-4 text-white" />
                </Link>
                <Link href="https://facebook.com" className="p-2 rounded-full hover:bg-white/10 transition-colors">
                  <Facebook className="h-4 w-4 text-white" />
                </Link>
                <Link href="https://twitter.com" className="p-2 rounded-full hover:bg-white/10 transition-colors">
                  <Twitter className="h-4 w-4 text-white" />
                </Link>
              </div>

              <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <Moon className="h-4 w-4 text-white" />
              </button>

              <button className="md:hidden p-2">
                <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                  <div className="w-full h-0.5 bg-white"></div>
                  <div className="w-full h-0.5 bg-white"></div>
                  <div className="w-full h-0.5 bg-white"></div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h1
            className={`text-6xl sm:text-7xl lg:text-9xl font-great-vibes mb-8 leading-tight transition-all duration-2000 transform ${
              textVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
            }`}
            style={{ transformOrigin: "center center" }}
          >
            Biyi Gboyega
          </h1>

          <div
            className={`transition-all duration-1000 transform ${
              showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <Button
              size="lg"
              className="bg-white text-gray-900 hover:bg-white/90 font-medium px-8 py-3 rounded-full transition-all duration-300 hover:scale-105"
            >
              Contact Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </main>

      {/* Quote Section */}
      <section className="relative z-10 bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-800 leading-relaxed mb-8">
            "Every photograph tells a story, but the most beautiful stories are those written by love, captured in a
            single moment, and treasured for a lifetime."
          </blockquote>
          <cite className="text-lg font-medium text-gray-600">— Biyi Gboyega</cite>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />
        {/* portfolio section */}
      <PortfolioSection />
      {/* bookme section */}
      <BookMeSection />

      <Footer />
    </div>
  )
}
