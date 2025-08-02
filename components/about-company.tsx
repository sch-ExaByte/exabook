import { Zap, Users, BookOpen, Award } from "lucide-react"

export default function AboutCompany() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Sobre a <span className="text-purple-600">Exabyte</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              A Exabyte é uma marca focada em educação tecnológica acessível e prática. Nosso objetivo é descomplicar o
              mundo digital com cursos, e-books e tutoriais que transformam iniciantes em especialistas.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              <strong>Passo a passo, "um bit de cada vez".</strong>
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
                <div className="text-gray-600">Exercícios</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-xl text-center">
              <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Prático</h3>
              <p className="text-sm text-gray-600">Aprendizado baseado em exercícios reais</p>
            </div>
            <div className="bg-green-50 p-6 rounded-xl text-center">
              <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Acessível</h3>
              <p className="text-sm text-gray-600">Conteúdo para todos os níveis</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-xl text-center">
              <BookOpen className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Didático</h3>
              <p className="text-sm text-gray-600">Material bem estruturado</p>
            </div>
            <div className="bg-orange-50 p-6 rounded-xl text-center">
              <Award className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Qualidade</h3>
              <p className="text-sm text-gray-600">Conteúdo de alta qualidade</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
