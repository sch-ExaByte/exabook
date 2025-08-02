"use client"

import { Button } from "@/components/ui/button"
import { BookOpen, Users, Download } from "lucide-react"

export default function Hero() {
  const scrollToEbooks = () => {
    document.getElementById("ebooks")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="bg-gradient-to-br from-gray-900 to-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              🚀 Domine <span className="text-purple-400">Tecnologia</span> com Nossos E-books
            </h1>

            <p className="text-xl text-gray-300 mb-8">
              Coleção completa de e-books práticos para você aprender programação, design e tecnologia de forma
              eficiente e consolidar seu conhecimento na prática.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-lg px-8" onClick={scrollToEbooks}>
                <BookOpen className="mr-2 h-5 w-5" />
                Ver E-books
              </Button>
            </div>

            <div className="flex items-center space-x-8 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-purple-400" />
                <span>E-books Práticos</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-purple-400" />
                <span>Todos os Níveis</span>
              </div>
              <div className="flex items-center space-x-2">
                <Download className="h-5 w-5 text-purple-400" />
                <span>Download Imediato</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="bg-gray-900 rounded-lg p-4 mb-4">
                <div className="flex space-x-2 mb-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <code className="text-green-400 text-sm">
                  {"# E-books Exabyte\n"}
                  {"ebooks = [\n"}
                  {'  "Python Essencial",\n'}
                  {'  "Descomplicando NMAP",\n'}
                  {'  "Java Essencial"\n'}
                  {"]\n\n"}
                  {"for ebook in ebooks:\n"}
                  {'    print(f"Aprenda {ebook}")'}
                </code>
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">Exabyte E-books</h3>
              <p className="text-gray-300 text-sm">Coleção completa de conhecimento tecnológico</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
