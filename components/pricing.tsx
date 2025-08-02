import { Button } from "@/components/ui/button"
import { Check, ShoppingCart, Clock, Shield } from "lucide-react"

export default function Pricing() {
  const features = [
    "50 exercícios práticos progressivos",
    "Soluções comentadas completas",
    "Dicas de boas práticas",
    "Projetos reais incluídos",
    "Download imediato",
    "Acesso vitalício",
    "Suporte por email",
  ]

  return (
    <section id="preco" className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">📥 Download imediato após a compra!</h2>
        <p className="text-xl text-gray-300 mb-12">
          Não perca tempo—comece sua jornada em Python hoje mesmo com exercícios que realmente ensinam!
        </p>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 max-w-md mx-auto border border-gray-700">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">PYTHON Essencial</h3>
            <p className="text-gray-300">50 Exercícios Práticos</p>
          </div>

          <div className="mb-6">
            <div className="text-4xl font-bold text-white mb-2">
              R$ 37
              <span className="text-lg font-normal text-gray-300">,00</span>
            </div>
            <div className="text-sm text-gray-400 line-through">De R$ 97,00</div>
          </div>

          <ul className="text-left space-y-3 mb-8">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-purple-400 flex-shrink-0" />
                <span className="text-gray-300">{feature}</span>
              </li>
            ))}
          </ul>

          <a href="https://hotm.art/8DZZJjy">
            <Button size="lg" className="w-full bg-purple-600 hover:bg-purple-700 text-lg py-4 mb-4">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Compre Já - Download Imediato
            </Button>
          </a>

          <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
            <div className="flex items-center space-x-1">
              <Shield className="h-4 w-4" />
              <span>Pagamento Seguro</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>Acesso Imediato</span>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-purple-900 border border-purple-700 rounded-xl p-6">
          <h4 className="font-bold text-white mb-2">🔥 Oferta por tempo limitado!</h4>
          <p className="text-gray-300">
            Aproveite o desconto de 50% e comece a dominar Python hoje mesmo. Esta oferta pode acabar a qualquer
            momento!
          </p>
        </div>
      </div>
    </section>
  )
}
