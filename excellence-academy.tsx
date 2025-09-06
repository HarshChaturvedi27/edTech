"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Users, Award, BookOpen, TrendingUp, Microscope, Calculator } from "lucide-react"

const ExcellenceAcademy = () => {
  const handleSmoothScroll = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault()
    const target = document.querySelector(targetId)
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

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
                  onClick={(e) => handleSmoothScroll(e, `#${item.toLowerCase()}`)}
                  className="text-gray-700 no-underline font-medium transition-colors duration-200 hover:text-red-600"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Hero Section - 100vh minus navbar */}
      <section className="bg-gradient-to-br from-blue-50 via-red-50 to-yellow-50 h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center h-full">
          {/* Hero Content */}
          <div className="space-y-6">
            <Badge className="bg-gradient-to-r from-yellow-400 to-red-400 text-white hover:from-yellow-500 hover:to-red-500 text-sm font-semibold px-4 py-2">
              🏆 India's Leading Academy
            </Badge>

            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-black leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-red-500 to-red-600 bg-clip-text text-transparent">
                  CHAMPIONS
                </span>
                <br />
                <span className="text-gray-900">ARE MADE</span>
              </h1>

              <h2 className="text-xl lg:text-2xl xl:text-3xl text-gray-700 font-light">
                Transform Your Academic Journey
              </h2>

              <p className="text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl">
                Join thousands of students who've achieved their dreams with our proven teaching methodology, expert
                faculty, and personalized learning approach.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 via-red-500 to-red-600 hover:from-blue-700 hover:via-red-600 hover:to-red-700 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg"
              >
                🚀 Start Learning Today
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-red-300 text-red-700 hover:bg-red-50 hover:border-red-400 px-8 py-6 text-lg font-semibold rounded-xl"
              >
                📞 Book Free Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              {[
                { number: "200K+", label: "Happy Students", icon: Users, color: "text-blue-600" },
                { number: "750+", label: "State Rankers", icon: Award, color: "text-red-600" },
                { number: "50+", label: "Pan India Branches", icon: TrendingUp, color: "text-yellow-600" },
              ].map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="text-center space-y-2">
                    <Icon className={`w-6 h-6 ${stat.color} mx-auto`} />
                    <div className="text-2xl lg:text-3xl font-bold text-gray-900">{stat.number}</div>
                    <div className="text-xs lg:text-sm text-gray-600">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Hero Card */}
          <div className="relative">
            <Card className="bg-gradient-to-br from-white via-blue-50 to-red-50 border-0 shadow-2xl rounded-3xl overflow-hidden">
              <CardContent className="p-6 lg:p-8 space-y-6">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 via-red-500 to-red-600 rounded-full flex items-center justify-center text-3xl text-white mx-auto">
                    🎓
                  </div>
                  <h3 className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
                    Excellence Guaranteed
                  </h3>
                  <p className="text-gray-600 text-sm lg:text-base">Join our proven success program</p>
                </div>

                <div className="space-y-3">
                  {[
                    "Expert Faculty Team",
                    "Personalized Learning",
                    "24/7 Doubt Support",
                    "Regular Mock Tests",
                    "Study Material Included",
                    "Performance Analytics",
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm lg:text-base">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-r from-yellow-400 via-red-400 to-red-500 rounded-2xl p-4 text-center">
                  <div className="text-white font-bold text-base lg:text-lg">🎯 SUCCESS STARTS NOW!</div>
                </div>
              </CardContent>
            </Card>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
              Top Rated
            </div>
            <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-yellow-400 to-red-400 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
              Proven Results
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Bar - 100vh */}
      <section className="bg-gradient-to-br from-blue-600 via-red-500 to-red-600 h-screen flex items-center relative overflow-hidden">
        {/* Background Pattern */}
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
              {
                icon: BookOpen,
                name: "SSC",
                description: "State Board Excellence",
                color: "from-red-400 to-red-600",
                bgColor: "bg-red-500/20",
              },
              {
                icon: BookOpen,
                name: "ICSE",
                description: "Council Curriculum",
                color: "from-yellow-400 to-yellow-600",
                bgColor: "bg-yellow-500/20",
              },
              {
                icon: BookOpen,
                name: "CBSE",
                description: "Central Board Focus",
                color: "from-blue-400 to-blue-600",
                bgColor: "bg-blue-500/20",
              },
              {
                icon: Microscope,
                name: "SCIENCE",
                description: "PCM & PCB Streams",
                color: "from-green-400 to-green-600",
                bgColor: "bg-green-500/20",
              },
              {
                icon: Calculator,
                name: "COMMERCE",
                description: "Business Studies",
                color: "from-purple-400 to-purple-600",
                bgColor: "bg-purple-500/20",
              },
            ].map((subject, index) => {
              const Icon = subject.icon
              return (
                <Card
                  key={index}
                  className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300 cursor-pointer group hover:scale-105 hover:-translate-y-2"
                >
                  <CardContent className="p-6 text-center space-y-4 h-full flex flex-col justify-between">
                    <div className="space-y-4">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${subject.color} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      <div>
                        <h3 className="text-white font-bold text-xl mb-2">{subject.name}</h3>
                        <p className="text-white/80 text-sm">{subject.description}</p>
                      </div>
                    </div>

                    <div className={`${subject.bgColor} rounded-lg p-3 mt-4`}>
                      <span className="text-white text-xs font-semibold">EXPLORE COURSES</span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <Button
              size="lg"
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-xl shadow-lg"
            >
              View All Programs →
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ExcellenceAcademy
