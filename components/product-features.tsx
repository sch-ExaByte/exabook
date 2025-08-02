import { CheckCircle, Target, Zap, Gift } from "lucide-react"

export default function ProductFeatures() {
  const features = [
    {
      icon: <Target className="h-8 w-8 text-purple-400" />,
      title: "Aprenda fazendo",
      description: "Exercícios progressivos que consolidam seu conhecimento na prática",
    },
    {
      icon: <Zap className="h-8 w-8 text-purple-500" />,
      title: "Temas organizados",
      description: "Desde sintaxe básica até projetos reais como calculadora de IMC e gerador de senhas",
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-purple-600" />,
      title: "Para todos os níveis",
      description: "Ideal para iniciantes ou quem deseja revisar os fundamentos",
    },
    {
      icon: <Gift className="h-8 w-8 text-purple-400" />,
      title: "Pronto para uso",
      description: "Basta baixar e começar a praticar agora mesmo!",
    },
  ]

  return (
    <section id="produto" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4"> Por que escolher este material?</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Um e-book completo com exercícios cuidadosamente elaborados para você aprender sobre tecnologia de forma prática e
            eficiente
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition-colors">
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
