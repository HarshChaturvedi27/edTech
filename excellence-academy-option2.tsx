"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, BookOpen, Microscope, Calculator, ChevronLeft, ChevronRight, Star } from "lucide-react"

const ExcellenceAcademyOption2 = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  // Testimonials Slideshow Data
  const testimonials = [
    {
      name: "Priya Sharma",
      achievement: "CBSE Topper 2024",
      score: "98.2%",
      image: "👩‍🎓",
      quote:
        "Excellence Academy's personalized approach helped me achieve my dream score. The faculty support was exceptional!",
      course: "CBSE 12th Science",
    },
    {
      name: "Arjun Patel",
      achievement: "State Rank 3",
      score: "97.8%",
      image: "👨‍🎓",
      quote: "The mock tests and doubt clearing sessions were game-changers. I couldn't have done it without EA!",
      course: "SSC Board",
    },
    {
      name: "Sneha Reddy",
      achievement: "Medical Entrance",
      score: "NEET Qualified",
      image: "👩‍⚕️",
      quote: "From average student to NEET qualifier - Excellence Academy made the impossible possible!",
      course: "Science Stream",
    },
    {
      name: "Rohit Kumar",
      achievement: "Commerce Topper",
      score: "96.5%",
      image: "👨‍💼",
      quote: "The practical approach to commerce subjects helped me understand concepts better than ever before.",
      course: "Commerce Stream",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [testimonials.length])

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

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-red-50 to-yellow-50 h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center h-full">
          <div className="space-y-6">
            <Badge className="bg-gradient-to-r from-yellow-400 to-red-400 text-white text-sm font-semibold px-4 py-2">
              🏆 India's Leading Academy
            </Badge>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-red-500 to-red-600 bg-clip-text text-transparent">
                CHAMPIONS
              </span>
              <br />
              <span className="text-gray-900">ARE MADE</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Join thousands of students who've achieved their dreams with our proven teaching methodology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 via-red-500 to-red-600 text-white px-8 py-6 text-lg font-semibold rounded-xl"
              >
                🚀 Start Learning Today
              </Button>
            </div>
          </div>

          <div className="relative">
            <Card className="bg-gradient-to-br from-white via-blue-50 to-red-50 border-0 shadow-2xl rounded-3xl">
              <CardContent className="p-8 space-y-6">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 via-red-500 to-red-600 rounded-full flex items-center justify-center text-3xl text-white mx-auto">
                    🎓
                  </div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
                    Excellence Guaranteed
                  </h3>
                </div>
                <div className="space-y-3">
                  {["Expert Faculty", "24/7 Support", "Mock Tests", "Study Material"].map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories Slideshow - 100vh */}
      <section className="bg-gradient-to-br from-gray-900 via-blue-900 to-red-900 h-screen flex items-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative z-10 w-full">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">SUCCESS STORIES</h2>
            <p className="text-xl text-white/90">Real students, Real achievements, Real success</p>
          </div>

          <div className="relative">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-in-out ${
                  index === currentTestimonial ? "opacity-100 scale-100" : "opacity-0 scale-95 absolute inset-0"
                }`}
              >
                <Card className="bg-white/10 backdrop-blur-md border border-white/20 max-w-4xl mx-auto">
                  <CardContent className="p-12">
                    <div className="grid md:grid-cols-3 gap-8 items-center">
                      {/* Student Info */}
                      <div className="text-center space-y-4">
                        <div className="text-6xl mb-4">{testimonial.image}</div>
                        <h3 className="text-2xl font-bold text-white">{testimonial.name}</h3>
                        <Badge className="bg-gradient-to-r from-yellow-400 to-red-400 text-white">
                          {testimonial.achievement}
                        </Badge>
                        <div className="text-3xl font-black text-yellow-400">{testimonial.score}</div>
                        <p className="text-white/80 text-sm">{testimonial.course}</p>
                      </div>

                      {/* Quote */}
                      <div className="md:col-span-2 space-y-6">
                        <div className="flex text-yellow-400 text-2xl mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-6 h-6 fill-current" />
                          ))}
                        </div>
                        <blockquote className="text-2xl text-white leading-relaxed italic">
                          "{testimonial.quote}"
                        </blockquote>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}

            {/* Navigation */}
            <button
              onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-md"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-md"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentTestimonial ? "bg-white scale-125" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="bg-gradient-to-br from-blue-600 via-red-500 to-red-600 h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-8 w-full">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">OUR SPECIALIZATIONS</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {[
              { icon: BookOpen, name: "SSC", color: "from-red-400 to-red-600" },
              { icon: BookOpen, name: "ICSE", color: "from-yellow-400 to-yellow-600" },
              { icon: BookOpen, name: "CBSE", color: "from-blue-400 to-blue-600" },
              { icon: Microscope, name: "SCIENCE", color: "from-green-400 to-green-600" },
              { icon: Calculator, name: "COMMERCE", color: "from-purple-400 to-purple-600" },
            ].map((subject, index) => {
              const Icon = subject.icon
              return (
                <Card
                  key={index}
                  className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <CardContent className="p-6 text-center space-y-4">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${subject.color} rounded-2xl flex items-center justify-center mx-auto`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-xl">{subject.name}</h3>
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

export default ExcellenceAcademyOption2
