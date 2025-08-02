"use client"

import { Mail, Shield, Clock } from "lucide-react"
import Image from "next/image"

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <a href="#" className="flex items-center space-x-3 mb-4">
              <Image
                src="/images/exabyte-logo.png"
                alt="Exabyte Logo"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="text-2xl font-bold text-white">Exabyte</span>
            </a>
            <p className="text-gray-400 mb-4">Educação tecnológica acessível e prática. Um bit de cada vez.</p>
            <div className="flex items-center space-x-2 text-gray-400">
              <Mail className="h-4 w-4" />
              <span>exabyteschool@gmail.com</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">E-books</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => scrollToSection("ebooks")} className="hover:text-white transition-colors">
                  Ver Todos os E-books
                </button>
              </li>
              <li>
                <a href="https://hotm.art/8DZZJjy" className="hover:text-white transition-colors">
                  Python Essencial
                </a>
              </li>
              <li>
                <span className="text-gray-500">Descomplicando NMAP (Em breve)</span>
              </li>
              <li>
                <span className="text-gray-500">Java Essencial (Em breve)</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => scrollToSection("sobre")} className="hover:text-white transition-colors">
                  Sobre a Exabyte
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("contato")} className="hover:text-white transition-colors">
                  Contato
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("ebooks")} className="hover:text-white transition-colors">
                  E-books
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Garantias</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-400">
                <Shield className="h-4 w-4 text-green-400" />
                <span>Pagamento Seguro</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Clock className="h-4 w-4 text-blue-400" />
                <span>Download Imediato</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Exabyte. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
