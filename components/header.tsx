"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToEbooks = () => {
    document.getElementById("ebooks")?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-black shadow-sm border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#" className="flex items-center space-x-3">
            <Image src="/images/exabyte-logo.png" alt="Exabyte Logo" width={40} height={40} className="rounded-full" />
            <span className="text-2xl font-bold text-white">Exabyte</span>
          </a>

          <div className="hidden md:block">
            <Button className="bg-purple-600 hover:bg-purple-700" onClick={scrollToEbooks}>
              Ver E-books
            </Button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <Button className="bg-purple-600 hover:bg-purple-700 w-full" onClick={scrollToEbooks}>
              Ver E-books
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
