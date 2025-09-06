"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Users, Award, BookOpen, TrendingUp, Microscope, Calculator, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [logoVisible, setLogoVisible] = useState(false)
  const [nameLetters, setNameLetters] = useState<boolean[]>([])
  const [sloganLetters, setSloganLetters] = useState<boolean[]>([])
  const [nameUnderline, setNameUnderline] = useState(false)
  const [sloganUnderline, setSloganUnderline] = useState(false)

  const companyName = "PASSION ACADEMY"
  const slogan = "NO ONE IS AVERAGE-EVERYONE MATTERS"

  useEffect(() => {
    const timer1 = setTimeout(() => setLogoVisible(true), 500)

    const timer2 = setTimeout(() => {
      // Initialize arrays
      setNameLetters(new Array(companyName.length).fill(false))
      setSloganLetters(new Array(slogan.length).fill(false))

      // Animate name letters from left to right
      companyName.split("").forEach((_, index) => {
        setTimeout(() => {
          setNameLetters((prev) => {
            const newArray = [...prev]
            newArray[index] = true
            return newArray
          })
        }, index * 80)
      })

      // Animate slogan letters from right to left
      slogan.split("").forEach((_, index) => {
        const reverseIndex = slogan.length - 1 - index
        setTimeout(() => {
          setSloganLetters((prev) => {
            const newArray = [...prev]
            newArray[reverseIndex] = true
            return newArray
          })
        }, index * 80)
      })
    }, 1000)

    const timer3 = setTimeout(() => setNameUnderline(true), 2500)
    const timer4 = setTimeout(() => setSloganUnderline(true), 2500)
    const timer5 = setTimeout(() => onComplete(), 4000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      clearTimeout(timer4)
      clearTimeout(timer5)
    }
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 bg-gradient-to-br from-blue-50 via-white to-red-50 flex items-center justify-center z-50"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex items-center gap-8">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={logoVisible ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="w-20 h-20 bg-gradient-to-br from-blue-600 via-red-500 to-red-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl"
        >
          PA
        </motion.div>

        {/* Text Content */}
        <div className="space-y-4">
          {/* Company Name */}
          <div className="space-y-2">
            <div className="text-3xl font-bold text-gray-900 tracking-wider">
              {companyName.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={nameLetters[index] ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="inline-block"
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={nameUnderline ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="h-1 bg-gradient-to-r from-blue-600 to-red-600 origin-left"
            />
          </div>

          {/* Slogan */}
          <div className="space-y-2">
            <div className="text-xl font-medium text-gray-700 tracking-wide">
              {slogan.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={sloganLetters[index] ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="inline-block"
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={sloganUnderline ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="h-0.5 bg-gradient-to-l from-red-600 to-blue-600 origin-right"
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const ExcellenceAcademy = () => {
  const [loading, setLoading] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSmoothScroll = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const target = document.querySelector(targetId)
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  const navItems = ["Home", "About", "Courses", "Resources", "Contact"]

  if (loading) {
    return <Preloader onComplete={() => setLoading(false)} />
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen font-sans"
    >
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-green-100/95 backdrop-blur-md border-b border-gray-200 p-4 fixed w-full top-0 z-40 shadow-sm"
      >
        <nav className="flex justify-between items-center max-w-7xl mx-auto">
          <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 via-red-500 to-red-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
              PA
            </div>
            <span className="text-gray-900 text-lg sm:text-xl font-bold">PASSION ACADEMY</span>
          </motion.div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex gap-6 lg:gap-8 list-none">
            {navItems.map((item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              >
                <motion.a
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => handleSmoothScroll(e, `#${item.toLowerCase()}`)}
                  className="text-gray-700 no-underline font-medium transition-colors duration-200 hover:text-red-600 relative"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                  <motion.div
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-red-600"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              </motion.li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div animate={{ rotate: mobileMenuOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.div>
          </motion.button>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-4 border-t border-gray-200 pt-4"
            >
              <ul className="space-y-2">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <motion.a
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => handleSmoothScroll(e, `#${item.toLowerCase()}`)}
                      className="block py-2 px-4 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors"
                      whileTap={{ scale: 0.98 }}
                    >
                      {item}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-400 via-pink-100 to-green-50 pt-24 sm:pt-28 pb-12 sm:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Text Content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Badge className="bg-gradient-to-r from-yellow-400 to-red-400 text-white hover:from-yellow-500 hover:to-red-500 text-sm font-semibold px-4 py-2 w-fit">
                🏆 India's Leading Academy
              </Badge>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <motion.span
                  className="bg-gradient-to-r from-blue-600 via-red-500 to-red-600 bg-clip-text text-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.7 }}
                >
                  NO ONE IS AVERAGE
                </motion.span>
                <br />
                <motion.span
                  className="text-gray-900"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.9 }}
                >
                  EVERYONE MATTERS
                </motion.span>
              </motion.h1>

              <motion.h2
                className="text-lg sm:text-xl md:text-2xl text-gray-700 font-light"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
              >
                Transform Your Academic Journey
              </motion.h2>

              <motion.p
                className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.3 }}
              >
                Join thousands of students who've achieved their dreams with our proven teaching methodology, expert
                faculty, and personalized learning approach.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-blue-600 via-red-500 to-red-600 text-white px-6 sm:px-8 py-4 text-base sm:text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  🚀 Start Learning Today
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-2 border-red-300 text-red-700 hover:bg-red-50 hover:border-red-400 px-6 sm:px-8 py-4 text-base sm:text-lg font-semibold rounded-xl"
                >
                  📞 Book Free Demo
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.7 }}
            >
              {[
                { number: "200K+", label: "Happy Students", icon: Users, color: "text-blue-600" },
                { number: "750+", label: "State Rankers", icon: Award, color: "text-red-600" },
                { number: "50+", label: "Pan India Branches", icon: TrendingUp, color: "text-yellow-600" },
              ].map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={index}
                    className="text-center space-y-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.9 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Icon className={`w-6 h-6 ${stat.color} mx-auto`} />
                    <div className="text-xl sm:text-2xl font-bold text-gray-900">{stat.number}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>

          {/* Hero Card */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.div whileHover={{ scale: 1.02, rotateY: 5 }} transition={{ duration: 0.3 }}>
              <Card className="bg-gradient-to-br from-white via-blue-50 to-red-50 border-0 shadow-2xl rounded-3xl overflow-hidden">
                <CardContent className="p-6 sm:p-8 space-y-6">
                  <motion.div
                    className="text-center space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                  >
                    <motion.div
                      className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-600 via-red-500 to-red-600 rounded-full flex items-center justify-center text-2xl sm:text-3xl text-white mx-auto"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      🎓
                    </motion.div>
                    <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
                      Excellence Guaranteed
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base">Join our proven success program</p>
                  </motion.div>

                  <motion.div
                    className="space-y-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1 }}
                  >
                    {[
                      "Chapter wise & weekly tests",
                      "Timely completion of syllabus",
                      "24/7 Doubt Support",
                      "Fundamental concept building",
                      "100% result - oriented focus",
                      "Daily doubt clearing",
                    ].map((feature, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                        whileHover={{ x: 5 }}
                      >
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.div
                    className="bg-gradient-to-r from-yellow-400 via-red-400 to-red-500 rounded-2xl p-3 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.8 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-white font-bold text-sm sm:text-base">🎯 SUCCESS STARTS NOW!</div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Floating Labels */}
            <motion.div
              className="absolute -top-4 -right-4 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-full font-bold text-xs sm:text-sm shadow-lg"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 2 }}
              whileHover={{ scale: 1.1 }}
            >
              Top Rated
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 bg-gradient-to-r from-yellow-400 to-red-400 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-full font-bold text-xs sm:text-sm shadow-lg"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 2.2 }}
              whileHover={{ scale: 1.1 }}
            >
              Proven Results
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="bg-gradient-to-br from-green-400 via-pink-300 to-pink-500 py-16 px-4 sm:px-6 relative overflow-hidden">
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

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">OUR SPECIALIZATIONS</h2>
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
              Comprehensive academic programs designed to excel in every field
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: BookOpen,
                name: "STATE BOARD",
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
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.05,
                    y: -10,
                    transition: { duration: 0.3 },
                  }}
                >
                  <Card className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300 cursor-pointer group h-full">
                    <CardContent className="p-6 text-center space-y-4 h-full flex flex-col justify-between">
                      <div className="space-y-4">
                        <motion.div
                          className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${subject.color} rounded-2xl flex items-center justify-center mx-auto shadow-lg`}
                          whileHover={{
                            scale: 1.2,
                            rotate: 360,
                            transition: { duration: 0.6 },
                          }}
                        >
                          <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                        </motion.div>
                        <div>
                          <h3 className="text-white font-bold text-lg sm:text-xl mb-1">{subject.name}</h3>
                          <p className="text-white/80 text-sm">{subject.description}</p>
                        </div>
                      </div>
                      <motion.div className={`${subject.bgColor} rounded-lg p-2`} whileHover={{ scale: 1.05 }}>
                        <span className="text-white text-xs font-semibold">EXPLORE COURSES</span>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* CTA */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-white text-red-600 hover:bg-gray-100 px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                View All Programs →
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}

export default ExcellenceAcademy
