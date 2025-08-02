"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Instagram, Mail, ChevronLeft, ChevronRight, User } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

interface InstagramProfile {
  id: number
  username: string
  profileUrl: string
  isMain: boolean
  email?: string
  profileImage?: string
  hasDefaultIcon?: boolean
}

export default function ContactSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [profiles, setProfiles] = useState<InstagramProfile[]>([
    {
      id: 1,
      username: "sch.exabyte",
      profileUrl: "https://www.instagram.com/sch.exabyte/",
      isMain: true,
      email: "exabyteschool@gmail.com",
      profileImage: "/images/exabyte-logo.png",
    },
    {
      id: 2,
      username: "aszinn_sec",
      profileUrl: "https://www.instagram.com/aszinn_sec/",
      isMain: false,
      profileImage: "/images/achilles.jpg",
    },
    {
      id: 3,
      username: "aeskh_",
      profileUrl: "https://www.instagram.com/aeskh_/",
      isMain: false,
      profileImage: "/images/matheus.jpg",
    },
    {
      id: 4,
      username: "_cavicchioli",
      profileUrl: "https://www.instagram.com/_cavicchioli/",
      isMain: false,
      profileImage: "/images/cavicchioli.jpg",
    },
    {
      id: 5,
      username: "pivetexz.7",
      profileUrl: "https://www.instagram.com/pivetexz.7/",
      isMain: false,
      hasDefaultIcon: true,
    },
  ])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % profiles.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + profiles.length) % profiles.length)
  }

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [])

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
    }),
  }

  return (
    <section id="contato" className="py-20 bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Contate Agora a Exabyte</h2>
          <p className="text-xl text-gray-300">
            Siga nossos perfis no Instagram e fique por dentro de todas as novidades
          </p>
        </motion.div>

        <div className="">
          <div className="flex items-center justify-center space-x-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={prevSlide}
              className="text-white hover:bg-gray-800 transition-all duration-300 hover:scale-110 flex-shrink-0"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            <div className="w-full max-w-sm">
              <AnimatePresence mode="wait" custom={1}>
                <motion.div
                  key={currentSlide}
                  custom={1}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.3 },
                  }}
                >
                  <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                    <CardContent className="p-6 text-center">
                      <motion.div
                        className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-4 border-purple-800"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {profiles[currentSlide].hasDefaultIcon ? (
                          <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                            <User className="h-10 w-10 text-white" />
                          </div>
                        ) : (
                          <Image
                            src={profiles[currentSlide].profileImage || "/placeholder.svg?height=80&width=80&text=IG"}
                            alt={`@${profiles[currentSlide].username}`}
                            width={80}
                            height={80}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </motion.div>

                      <motion.h3
                        className="text-xl font-bold text-white mb-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        @{profiles[currentSlide].username}
                      </motion.h3>

                      {profiles[currentSlide].isMain && (
                        <motion.div
                          className="flex items-center justify-center space-x-2 text-gray-300 text-sm mb-4"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <Mail className="h-4 w-4" />
                          <span>{profiles[currentSlide].email}</span>
                        </motion.div>
                      )}

                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <a href={profiles[currentSlide].profileUrl} target="_blank" rel="noopener noreferrer">
                          <Button className="bg-transparent border-2 border-purple-600 text-purple-400 hover:border-purple-500 hover:text-purple-300 transition-all duration-300">
                            <Instagram className="mr-2 h-4 w-4" />
                            Contate Agora
                          </Button>
                        </a>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatePresence>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={nextSlide}
              className="text-white hover:bg-gray-800 transition-all duration-300 hover:scale-110 flex-shrink-0"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          <div className="flex justify-center space-x-2 mt-6">
            {profiles.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-purple-600 scale-125" : "bg-gray-600 hover:bg-gray-500"
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
