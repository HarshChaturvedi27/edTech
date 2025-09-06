"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  CheckCircle,
  Users,
  BookOpen,
  Microscope,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Clock,
  Target,
} from "lucide-react"

const ExcellenceAcademyOption3 = () => {
  const [currentCourse, setCurrentCourse] = useState(0)

  // Courses Slideshow Data
  const courses = [
    {
      title: "CBSE Excellence Program",
      subtitle: "Complete Board Preparation",
      duration: "12 Months",
      students: "5000+",
      successRate: "98%",
      features: ["Live Classes", "Recorded Sessions", "Mock Tests", "Doubt Support"],
      price: "₹15,000",
      bgColor: "from-blue-500 to-blue-700",
      icon: "📚",
    },
    {
      title: "Science Stream Mastery",
      subtitle: "PCM & PCB Excellence",
      duration: "24 Months",
      students: "3000+",
      successRate: "95%",
      features: ["Lab Sessions", "Practical Training", "NEET/JEE Prep", "Expert Faculty"],
      price: "₹25,000",
      bgColor: "from-green-500 to-green-700",
      icon: "🔬",
    },
    {
      title: "Commerce Champion",
      subtitle: "Business Studies Focus",
      duration: "12 Months",
      students: "2000+",
      successRate: "97%",
      features: ["Case Studies", "Practical Projects", "Industry Exposure", "Career Guidance"],
      price: "₹12,000",
      bgColor: "from-purple-500 to-purple-700",
      icon: "💼",
    },
    {
      title: "State Board Success",
      subtitle: "SSC & HSC Preparation",
      duration: "10 Months",
      students: "8000+",
      successRate: "99%",
      features: ["Regional Language", "Local Curriculum", "Board Pattern", "Previous Papers"],
      price: "₹10,000",
      bgColor: "from-red-500 to-red-700",
      icon: "🎯",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentCourse((prev) => (prev + 1) % courses.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [courses.length])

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
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 via-red-500 to-red-600 text-white px-8 py-6 text-lg font-semibold rounded-xl"
            >
              🚀 Start Learning Today
            </Button>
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
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Courses Slideshow - 100vh */}
      <section className="bg-gradient-to-br from-gray-50 to-blue-50 h-screen flex items-center relative">
        <div className="max-w-7xl mx-auto px-8 relative z-10 w-full">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent mb-4">
              OUR PROGRAMS
            </h2>
            <p className="text-xl text-gray-600">Choose the perfect program for your academic journey</p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {courses.map((course, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ease-in-out ${
                  index === currentCourse ? "opacity-100 scale-100" : "opacity-0 scale-95 absolute inset-0"
                }`}
              >
                <Card className={`bg-gradient-to-br ${course.bgColor} border-0 shadow-2xl overflow-hidden`}>
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-2">
                      {/* Course Info */}
                      <div className="p-12 text-white space-y-6">
                        <div className="text-6xl mb-4">{course.icon}</div>
                        <h3 className="text-4xl font-black">{course.title}</h3>
                        <p className="text-xl opacity-90">{course.subtitle}</p>

                        <div className="grid grid-cols-3 gap-4 py-6">
                          <div className="text-center">
                            <Clock className="w-8 h-8 mx-auto mb-2" />
                            <div className="font-bold">{course.duration}</div>
                            <div className="text-sm opacity-80">Duration</div>
                          </div>
                          <div className="text-center">
                            <Users className="w-8 h-8 mx-auto mb-2" />
                            <div className="font-bold">{course.students}</div>
                            <div className="text-sm opacity-80">Students</div>
                          </div>
                          <div className="text-center">
                            <Target className="w-8 h-8 mx-auto mb-2" />
                            <div className="font-bold">{course.successRate}</div>
                            <div className="text-sm opacity-80">Success</div>
                          </div>
                        </div>

                        <div className="text-3xl font-black">{course.price}</div>

                        <Button
                          size="lg"
                          className="bg-white text-gray-900 hover:bg-gray-100 w-full py-4 text-lg font-bold"
                        >
                          Enroll Now
                        </Button>
                      </div>

                      {/* Features */}
                      <div className="bg-white/10 backdrop-blur-md p-12 space-y-6">
                        <h4 className="text-2xl font-bold text-white mb-6">What's Included:</h4>
                        <div className="space-y-4">
                          {course.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-3 text-white">
                              <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                              <span className="text-lg">{feature}</span>
                            </div>
                          ))}
                        </div>

                        <div className="bg-white/20 rounded-xl p-6 mt-8">
                          <div className="text-white text-center">
                            <div className="text-2xl font-bold mb-2">🎯 Success Guarantee</div>
                            <p className="opacity-90">Money back if not satisfied with results</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}

            {/* Navigation */}
            <button
              onClick={() => setCurrentCourse((prev) => (prev - 1 + courses.length) % courses.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 bg-white shadow-lg hover:shadow-xl text-gray-700 p-4 rounded-full transition-all duration-200"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setCurrentCourse((prev) => (prev + 1) % courses.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 bg-white shadow-lg hover:shadow-xl text-gray-700 p-4 rounded-full transition-all duration-200"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {courses.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentCourse(index)}
                className={`w-4 h-4 rounded-full transition-all duration-200 ${
                  index === currentCourse ? "bg-blue-600 scale-125" : "bg-gray-300"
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

export default ExcellenceAcademyOption3
