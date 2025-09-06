"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Microscope, Calculator, ChevronLeft, ChevronRight } from "lucide-react"

const ExcellenceAcademyOption1 = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Hero Slideshow Data
  const heroSlides = [
    {
      title: "CHAMPIONS ARE MADE",
      subtitle: "Transform Your Academic Journey",
      description: "Join thousands of students who've achieved their dreams with our proven methodology.",
      cta: "Start Learning Today",
      bgGradient: "from-blue-600 via-red-500 to-red-600",
      image: "🎓",
    },
    {
      title: "EXCELLENCE DELIVERED",
      subtitle: "Expert Faculty & Proven Results",
      description: "750+ state rankers and 200K+ successful students trust our teaching methods.",
      cta: "View Success Stories",
      bgGradient: "from-red-500 via-yellow-500 to-red-600",
      image: "🏆",
    },
    {
      title: "FUTURE READY",
      subtitle: "Modern Learning Solutions",
      description: "24/7 doubt support, personalized learning, and comprehensive study materials.",
      cta: "Explore Programs",
      bgGradient: "from-blue-700 via-blue-500 to-red-500",
      image: "🚀",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)

  return (
    <div className="min-h-screen font-sans">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-gray-200 p-4 fixed w-full top-0 z-50 shadow-sm">
        <nav className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-red-500 to-red-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
              EA
            </div>
            <span className="text-gray-900 text-xl font-bold">EXCELLENCE ACADEMY</span>
          </div>
          <ul className="hidden md:flex gap-8 list-none">
            {["Home", "About", "Courses", "Resources", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 no-underline font-medium transition-colors duration-200 hover:text-red-600"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Hero Slideshow Section - 100vh */}
      <section className="h-screen relative overflow-hidden pt-20">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-gradient-to-br ${slide.bgGradient} transition-all duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            <div className="max-w-7xl mx-auto px-8 h-full flex items-center">
              <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
                {/* Content */}
                <div className="space-y-6 text-white">
                  <Badge className="bg-white/20 text-white hover:bg-white/30 text-sm font-semibold px-4 py-2">
                    🏆 India's Leading Academy
                  </Badge>

                  <h1 className="text-5xl lg:text-7xl font-black leading-tight">{slide.title}</h1>

                  <h2 className="text-2xl lg:text-3xl font-light opacity-90">{slide.subtitle}</h2>

                  <p className="text-lg opacity-80 max-w-2xl">{slide.description}</p>

                  <Button
                    size="lg"
                    className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-6 text-lg font-semibold rounded-xl"
                  >
                    {slide.cta}
                  </Button>
                </div>

                {/* Visual Element */}
                <div className="text-center">
                  <div className="text-9xl mb-4 animate-pulse">{slide.image}</div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-md transition-all duration-200"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-md transition-all duration-200"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide ? "bg-white scale-125" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Specializations Section */}
      <section className="bg-gradient-to-br from-blue-600 via-red-500 to-red-600 h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px),
                             radial-gradient(circle at 75% 75%, white 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-8 relative z-10 w-full">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">OUR SPECIALIZATIONS</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Comprehensive academic programs designed to excel in every field
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {[
              { icon: BookOpen, name: "SSC", description: "State Board Excellence", color: "from-red-400 to-red-600" },
              {
                icon: BookOpen,
                name: "ICSE",
                description: "Council Curriculum",
                color: "from-yellow-400 to-yellow-600",
              },
              { icon: BookOpen, name: "CBSE", description: "Central Board Focus", color: "from-blue-400 to-blue-600" },
              {
                icon: Microscope,
                name: "SCIENCE",
                description: "PCM & PCB Streams",
                color: "from-green-400 to-green-600",
              },
              {
                icon: Calculator,
                name: "COMMERCE",
                description: "Business Studies",
                color: "from-purple-400 to-purple-600",
              },
            ].map((subject, index) => {
              const Icon = subject.icon
              return (
                <Card
                  key={index}
                  className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer group hover:scale-105"
                >
                  <CardContent className="p-6 text-center space-y-4">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${subject.color} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-xl">{subject.name}</h3>
                    <p className="text-white/80 text-sm">{subject.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ExcellenceAcademyOption1
