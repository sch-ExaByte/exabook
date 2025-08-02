import { Code, Database, Cog, Calculator, Lightbulb } from "lucide-react"

export default function Topics() {
  const topics = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "Sintaxe básica e primeiro programa",
      description: "Fundamentos da linguagem Python",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Variáveis e tipos de dados",
      description: "Strings, números, listas e dicionários",
    },
    {
      icon: <Cog className="h-6 w-6" />,
      title: "Operadores aritméticos e lógicos",
      description: "Manipulação de dados e lógica",
    },
    {
      icon: <Code className="h-6 w-6" />,
      title: "Estruturas de controle",
      description: "Condicionais (if/else) e loops (for/while)",
    },
    {
      icon: <Cog className="h-6 w-6" />,
      title: "Funções e modularização",
      description: "Criação e organização de código reutilizável",
    },
    {
      icon: <Calculator className="h-6 w-6" />,
      title: "Projetos práticos",
      description: "Calculadora de IMC, gerador de senhas e mais",
    },
  ]

  const bonus = [
    {
      icon: <Code className="h-6 w-6 text-green-600" />,
      title: "Soluções comentadas dos exercícios",
    },
    {
      icon: <Lightbulb className="h-6 w-6 text-yellow-600" />,
      title: "Dicas de boas práticas e otimização",
    },
  ]

  return (
    <section id="topicos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"> Tópicos abordados</h2>
          <p className="text-xl text-gray-600">Conteúdo estruturado para uma aprendizagem progressiva</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {topics.map((topic, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">{topic.icon}</div>
                <h3 className="font-semibold text-gray-900">{topic.title}</h3>
              </div>
              <p className="text-gray-600 text-sm">{topic.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center"> Bônus incluídos</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {bonus.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                {item.icon}
                <span className="text-gray-800 font-medium">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
