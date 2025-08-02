import Header from "@/components/header"
import Hero from "@/components/hero"
import ProductFeatures from "@/components/product-features"
import EbooksSection from "@/components/ebooks-section"
import AboutCompany from "@/components/about-company"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <ProductFeatures />
      <EbooksSection />
      <AboutCompany />
      <ContactSection />
      <Footer />
    </div>
  )
}
