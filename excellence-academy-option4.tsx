"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Microscope, Calculator, ChevronLeft, ChevronRight, Trophy, Medal, Star } from "lucide-react"

const ExcellenceAcademyOption4 = () => {
  const [currentAchievement, setCurrentAchievement] = useState(0)

  // Achievements Slideshow Data
  const achievements = [
    {
      year: "2024",
      title: "Record Breaking Results",
      stats: [
        { number: "750+", label: "State Rankers", icon: Trophy },
        { number: "98.5%", label: "Pass Rate", icon: Star },
        { number: "50+", label: "100% Scorers", icon: Medal },
      ],
      highlight: "Highest success rate in academy history",
      bgGradient: "from-blue-600 via-red-500 to-yellow-500",
    },
    {
      year: "2023",
      title: "National Recognition",
      stats: [
        { number: "500+", label: "Toppers", icon: Trophy },
        { number: "97.8%", label: "Success Rate", icon: Star },
        { number: "25+", label: "Perfect Scores", icon: Medal },
      ],
      highlight: "Awarded 'Best Educational Institute' by Education Ministry",
      bgGradient: "from-red-600 via-purple-500 to-blue-500",
    },
    {
      year: "2022",
      title: "Excellence Milestone",
      stats: [
        { number: "400+", label: "Achievers", icon: Trophy },
        { number: "96.5%", label: "Results", icon: Star },
        { number: "15+", label: "Distinctions", icon: Medal },
      ],
      highlight: "Crossed 200,000 successful students milestone",
      bgGradient: "from-green-600 via-blue-500 to-red-500",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAchievement((prev) => (prev + 1) % achievements.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [achievements.length])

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

      {/* Achievements Slideshow - 100vh */}
      <section className="h-screen relative overflow-hidden">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-gradient-to-br ${achievement.bgGradient} transition-all duration-1000 ease-in-out ${
              index === currentAchievement ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            <div className="max-w-7xl mx-auto px-8 h-full flex items-center relative z-10">
              <div className="w-full text-center text-white space-y-12">
                <div className="space-y-6">
                  <Badge className="bg-white/20 text-white text-lg font-bold px-6 py-3">Year {achievement.year}</Badge>
                  <h2 className="text-5xl lg:text-7xl font-black">{achievement.title}</h2>
                  <p className="text-2xl opacity-90 max-w-3xl mx-auto">{achievement.highlight}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
                  {achievement.stats.map((stat, idx) => {
                    const Icon = stat.icon
                    return (
                      <Card key={idx} className="bg-white/10 backdrop-blur-md border border-white/20">
                        <CardContent className="p-8 text-center space-y-4">
                          <Icon className="w-16 h-16 text-yellow-400 mx-auto" />
                          <div className="text-4xl font-black text-white">{stat.number}</div>
                          <div className="text-xl text-white/90">{stat.label}</div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                <Button
                  size="lg"
                  className="bg-white text-gray-900 hover:bg-gray-100 px-12 py-6 text-xl font-bold rounded-xl"
                >
                  View Detailed Results
                </Button>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation */}
        <button
          onClick={() => setCurrentAchievement((prev) => (prev - 1 + achievements.length) % achievements.length)}
          className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-4 rounded-full backdrop-blur-md z-20"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button
          onClick={() => setCurrentAchievement((prev) => (prev + 1) % achievements.length)}
          className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-4 rounded-full backdrop-blur-md z-20"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-20">
          {achievements.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentAchievement(index)}
              className={`w-4 h-4 rounded-full transition-all duration-200 ${
                index === currentAchievement ? "bg-white scale-125" : "bg-white/50"
              }`}
            />
          ))}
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

export default ExcellenceAcademyOption4
