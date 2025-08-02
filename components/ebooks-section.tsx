"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Clock, CheckCircle } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"

export default function EbooksSection() {
  const ebooks = [
    {
      id: 1,
      title: "PYTHON Essencial",
      subtitle: "50 Exercícios Práticos do Zero ao Intermediário",
      description:
        "Aprenda Python de forma prática com 50 exercícios cuidadosamente elaborados, desde conceitos básicos até projetos reais como calculadora de IMC e gerador de senhas.",
      price: "R$ 37,00",
      originalPrice: "R$ 97,00",
      image: "/images/capa-python.png",
      available: true,
      link: "https://hotm.art/8DZZJjy",
      features: ["50 exercícios progressivos", "Soluções comentadas", "Projetos práticos", "Download imediato"],
    },
    {
      id: 2,
      title: "Descomplicando NMAP",
      subtitle: "Pentest e Segurança de Redes",
      description:
        "Em breve: E-book completo sobre NMAP, técnicas de pentest, análise de vulnerabilidades e segurança de redes. Cadastre-se para ser notificado do lançamento.",
      price: "R$ 42,00",
      originalPrice: "R$ 112,00",
      available: false,
      link: "#",
      features: ["Técnicas de Pentest", "Análise de Vulnerabilidades", "Segurança de Redes", "Casos Práticos"],
    },
    {
      id: 3,
      title: "Java Essencial",
      subtitle: "Programação Orientada a Objetos",
      description:
        "Em breve: Domine Java desde o básico até conceitos avançados de POO, Spring Framework e desenvolvimento de aplicações enterprise.",
      price: "R$ 45,00",
      originalPrice: "R$ 125,00",
      available: false,
      link: "#",
      features: ["POO Completo", "Spring Framework", "APIs REST", "Projetos Enterprise"],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="ebooks" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4"> Nossa Coleção de E-books</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transforme sua carreira com conhecimento prático e direto ao ponto. Cada e-book é cuidadosamente elaborado
            para acelerar seu aprendizado.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {ebooks.map((ebook) => (
            <motion.div key={ebook.id} variants={cardVariants}>
              <Card className="bg-gray-900 border-gray-700 hover:bg-gray-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <CardContent className="p-0">
                  <div className="relative">
                    {ebook.image ? (
                      <Image
                        src={ebook.image || "/placeholder.svg"}
                        alt={ebook.title}
                        width={300}
                        height={400}
                        className="w-full h-64 object-cover rounded-t-lg"
                      />
                    ) : (
                      <div className="w-full h-64 bg-gradient-to-br from-purple-600 to-blue-600 rounded-t-lg flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-4xl mb-2">📖</div>
                          <div className="text-white font-bold text-lg">{ebook.title}</div>
                        </div>
                      </div>
                    )}
                    {ebook.available ? (
                      <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                        Disponível
                      </div>
                    ) : (
                      <div className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Em Breve
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{ebook.title}</h3>
                    <p className="text-purple-400 text-sm mb-3">{ebook.subtitle}</p>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-3">{ebook.description}</p>

                    <div className="space-y-2 mb-4">
                      {ebook.features.map((feature, index) => (
                        <motion.div
                          key={index}
                          className="flex items-center space-x-2"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <CheckCircle className="h-4 w-4 text-purple-400 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-2xl font-bold text-white">{ebook.price}</div>
                        <div className="text-sm text-gray-400 line-through">{ebook.originalPrice}</div>
                      </div>
                      {ebook.available && (
                        <div className="flex items-center space-x-1 text-green-400 text-sm">
                          <Clock className="h-4 w-4" />
                          <span>Download Imediato</span>
                        </div>
                      )}
                    </div>

                    {ebook.available ? (
                      <a href={ebook.link} className="w-full">
                        <Button className="w-full bg-purple-600 hover:bg-purple-700 transition-all duration-300 hover:scale-105">
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Compre Agora
                        </Button>
                      </a>
                    ) : (
                      <Button disabled className="w-full bg-gray-700 text-gray-400 cursor-not-allowed">
                        <Clock className="mr-2 h-4 w-4" />
                        Em Breve
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
