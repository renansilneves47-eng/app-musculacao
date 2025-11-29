"use client"

import { useState } from "react"
import { 
  Dumbbell, Home, Building2, CheckCircle2, Trophy, Star, 
  ArrowRight, Zap, Target, Users, Clock, Shield, ChevronRight,
  X, Sparkles, Award, TrendingUp, Apple, Pill, Wind, Flame
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

type Screen = "landing" | "quiz" | "checkout"

interface QuizAnswers {
  goal: string
  level: string
  location: string
  frequency: string
}

export default function FitStartLanding() {
  const [screen, setScreen] = useState<Screen>("landing")
  const [quizStep, setQuizStep] = useState(1)
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers>({
    goal: "",
    level: "",
    location: "",
    frequency: ""
  })
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")

  const handleQuizAnswer = (field: keyof QuizAnswers, value: string) => {
    setQuizAnswers({ ...quizAnswers, [field]: value })
    if (quizStep < 4) {
      setQuizStep(quizStep + 1)
    } else {
      setScreen("checkout")
    }
  }

  // LANDING PAGE
  if (screen === "landing") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A1628] via-[#1a2332] to-[#0A1628] text-white">
        {/* Hero Section */}
        <header className="border-b border-[#D4AF37]/20 backdrop-blur-sm bg-black/30">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-[#D4AF37] to-[#B8941F] p-3 rounded-xl shadow-lg shadow-[#D4AF37]/30">
                  <Dumbbell className="w-7 h-7 text-[#0A1628]" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-[#D4AF37]">FitStart Pro</h1>
                  <p className="text-xs text-gray-300">Transforme seu corpo</p>
                </div>
              </div>
              <Button 
                onClick={() => setScreen("quiz")}
                className="bg-gradient-to-r from-[#8B0000] to-[#B22222] hover:from-[#A00000] hover:to-[#CD5C5C] text-white shadow-lg shadow-[#8B0000]/30"
              >
                Começar Agora
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-12 space-y-20">
          {/* Hero Content */}
          <section className="text-center max-w-4xl mx-auto space-y-8">
            <Badge className="bg-[#D4AF37]/30 text-[#D4AF37] border-[#D4AF37]/50 text-sm px-4 py-1">
              🔥 Mais de 15.000 alunos transformados
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Comece sua jornada na
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent"> musculação </span>
              hoje mesmo
            </h1>
            
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Treinos completos, alongamentos, dietas personalizadas e suplementação adequada. 
              Tudo que você precisa para transformar seu corpo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={() => setScreen("quiz")}
                size="lg"
                className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] hover:from-[#B8941F] hover:to-[#D4AF37] text-[#0A1628] text-lg px-8 py-6 shadow-2xl shadow-[#D4AF37]/30 hover:scale-105 transition-all font-bold"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Fazer Quiz Gratuito
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-[#8B0000]" />
                <span>Sem compromisso • Resultados em 30 dias</span>
              </div>
            </div>

            {/* Social Proof */}
            <div className="flex items-center justify-center gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#D4AF37]">15k+</div>
                <div className="text-sm text-gray-400">Alunos Ativos</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-[#D4AF37]">4.9★</div>
                <div className="text-sm text-gray-400">Avaliação</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-[#D4AF37]">98%</div>
                <div className="text-sm text-gray-400">Satisfação</div>
              </div>
            </div>
          </section>

          {/* Benefícios */}
          <section className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Por que escolher o FitStart Pro?
              </h2>
              <p className="text-gray-300 text-lg">
                Tudo que você precisa para começar sua transformação
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-[#1a2f4d]/40 to-[#0A1628]/40 border-[#D4AF37]/30 backdrop-blur-sm hover:scale-105 transition-all">
                <CardContent className="p-8 text-center">
                  <div className="bg-[#D4AF37]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Dumbbell className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">12 Treinos Completos</h3>
                  <p className="text-gray-300">
                    6 treinos para casa e 6 para academia, com progressão gradual
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-[#1a2f4d]/40 to-[#0A1628]/40 border-[#D4AF37]/30 backdrop-blur-sm hover:scale-105 transition-all">
                <CardContent className="p-8 text-center">
                  <div className="bg-[#8B0000]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Wind className="w-8 h-8 text-[#8B0000]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Alongamentos</h3>
                  <p className="text-gray-300">
                    Rotinas completas de alongamento pré e pós-treino
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-[#1a2f4d]/40 to-[#0A1628]/40 border-[#D4AF37]/30 backdrop-blur-sm hover:scale-105 transition-all">
                <CardContent className="p-8 text-center">
                  <div className="bg-[#D4AF37]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Apple className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Dietas Personalizadas</h3>
                  <p className="text-gray-300">
                    5 tipos de dieta para diferentes objetivos e estilos
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-[#1a2f4d]/40 to-[#0A1628]/40 border-[#D4AF37]/30 backdrop-blur-sm hover:scale-105 transition-all">
                <CardContent className="p-8 text-center">
                  <div className="bg-[#8B0000]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Pill className="w-8 h-8 text-[#8B0000]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Suplementação</h3>
                  <p className="text-gray-300">
                    Guia completo de suplementos adequados para iniciantes
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Treinos Detalhados */}
          <section className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                12 Treinos Profissionais
              </h2>
              <p className="text-gray-300 text-lg">
                Progressão completa para iniciantes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Treinos Casa */}
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#D4AF37] flex items-center gap-2">
                    <Home className="w-5 h-5" />
                    Treinos em Casa (6)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino 1: Peito e Tríceps (Flexões, mergulhos)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino 2: Costas e Bíceps (Remadas, chin-ups)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino 3: Pernas e Glúteos (Agachamentos, afundos)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino 4: Ombros e Core (Prancha, elevações)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino 5: Full Body Iniciante (Corpo todo)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino 6: HIIT Cardio (Alta intensidade)</span>
                  </div>
                </CardContent>
              </Card>

              {/* Treinos Academia */}
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#D4AF37] flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    Treinos na Academia (6)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino A: Peito, Ombro e Tríceps (Push)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino B: Costas e Bíceps (Pull)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino C: Pernas Completo (Legs)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino D: Upper Body (Parte superior)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino E: Lower Body (Parte inferior)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Treino F: Full Body Avançado</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Alongamentos */}
          <section className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Rotinas de Alongamento
              </h2>
              <p className="text-gray-300 text-lg">
                Previna lesões e melhore sua flexibilidade
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-[#1a2f4d]/40 border-[#8B0000]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#8B0000] flex items-center gap-2">
                    <Wind className="w-5 h-5" />
                    Pré-Treino (5-10 min)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-gray-300">
                  <p>• Alongamento dinâmico</p>
                  <p>• Rotação de articulações</p>
                  <p>• Aquecimento cardiovascular leve</p>
                  <p>• Mobilidade de quadril e ombros</p>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#8B0000]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#8B0000] flex items-center gap-2">
                    <Wind className="w-5 h-5" />
                    Pós-Treino (10-15 min)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-gray-300">
                  <p>• Alongamento estático</p>
                  <p>• Relaxamento muscular</p>
                  <p>• Respiração profunda</p>
                  <p>• Liberação miofascial</p>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#8B0000]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#8B0000] flex items-center gap-2">
                    <Wind className="w-5 h-5" />
                    Dia de Descanso
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-gray-300">
                  <p>• Yoga para iniciantes</p>
                  <p>• Alongamento completo</p>
                  <p>• Mobilidade articular</p>
                  <p>• Recuperação ativa</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Dietas */}
          <section className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                5 Tipos de Dieta
              </h2>
              <p className="text-gray-300 text-lg">
                Escolha a dieta ideal para seu objetivo
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#D4AF37] flex items-center gap-2">
                    <Flame className="w-5 h-5" />
                    Dieta Bulking
                  </CardTitle>
                  <CardDescription className="text-gray-400">Para ganho de massa</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-gray-300 text-sm">
                  <p><strong>Calorias:</strong> Superávit de 300-500 kcal</p>
                  <p><strong>Proteínas:</strong> 2g por kg de peso</p>
                  <p><strong>Carboidratos:</strong> 4-6g por kg</p>
                  <p><strong>Gorduras:</strong> 1g por kg</p>
                  <p className="text-[#D4AF37] pt-2">6 refeições por dia</p>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#D4AF37] flex items-center gap-2">
                    <Flame className="w-5 h-5" />
                    Dieta Cutting
                  </CardTitle>
                  <CardDescription className="text-gray-400">Para definição muscular</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-gray-300 text-sm">
                  <p><strong>Calorias:</strong> Déficit de 300-500 kcal</p>
                  <p><strong>Proteínas:</strong> 2.5g por kg de peso</p>
                  <p><strong>Carboidratos:</strong> 2-3g por kg</p>
                  <p><strong>Gorduras:</strong> 0.8g por kg</p>
                  <p className="text-[#D4AF37] pt-2">5-6 refeições por dia</p>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#D4AF37] flex items-center gap-2">
                    <Flame className="w-5 h-5" />
                    Dieta Balanceada
                  </CardTitle>
                  <CardDescription className="text-gray-400">Manutenção e saúde</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-gray-300 text-sm">
                  <p><strong>Calorias:</strong> Manutenção (TMB x 1.5)</p>
                  <p><strong>Proteínas:</strong> 1.8g por kg de peso</p>
                  <p><strong>Carboidratos:</strong> 3-4g por kg</p>
                  <p><strong>Gorduras:</strong> 1g por kg</p>
                  <p className="text-[#D4AF37] pt-2">4-5 refeições por dia</p>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#D4AF37] flex items-center gap-2">
                    <Flame className="w-5 h-5" />
                    Dieta Low Carb
                  </CardTitle>
                  <CardDescription className="text-gray-400">Redução de carboidratos</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-gray-300 text-sm">
                  <p><strong>Calorias:</strong> Déficit moderado</p>
                  <p><strong>Proteínas:</strong> 2.2g por kg de peso</p>
                  <p><strong>Carboidratos:</strong> 1-2g por kg</p>
                  <p><strong>Gorduras:</strong> 1.2g por kg</p>
                  <p className="text-[#D4AF37] pt-2">4-5 refeições por dia</p>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#D4AF37] flex items-center gap-2">
                    <Flame className="w-5 h-5" />
                    Dieta Vegetariana
                  </CardTitle>
                  <CardDescription className="text-gray-400">Sem carne, com proteínas</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-gray-300 text-sm">
                  <p><strong>Calorias:</strong> Conforme objetivo</p>
                  <p><strong>Proteínas:</strong> 2g por kg (vegetal)</p>
                  <p><strong>Carboidratos:</strong> 3-5g por kg</p>
                  <p><strong>Gorduras:</strong> 1g por kg</p>
                  <p className="text-[#D4AF37] pt-2">5-6 refeições por dia</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Suplementos */}
          <section className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Guia de Suplementação
              </h2>
              <p className="text-gray-300 text-lg">
                Suplementos adequados para iniciantes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-[#1a2f4d]/40 border-[#8B0000]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#8B0000] flex items-center gap-2">
                    <Pill className="w-5 h-5" />
                    Essenciais para Iniciantes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-white font-semibold mb-1">Whey Protein</h4>
                    <p className="text-gray-300 text-sm">30g pós-treino ou entre refeições. Ajuda na recuperação muscular.</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Creatina</h4>
                    <p className="text-gray-300 text-sm">5g por dia (qualquer horário). Aumenta força e ganho muscular.</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Multivitamínico</h4>
                    <p className="text-gray-300 text-sm">1 dose pela manhã. Supre deficiências nutricionais.</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Ômega 3</h4>
                    <p className="text-gray-300 text-sm">1-2g por dia. Anti-inflamatório e saúde cardiovascular.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#8B0000]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#8B0000] flex items-center gap-2">
                    <Pill className="w-5 h-5" />
                    Opcionais (Intermediário)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-white font-semibold mb-1">BCAA</h4>
                    <p className="text-gray-300 text-sm">5-10g durante treino. Reduz fadiga e catabolismo muscular.</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Glutamina</h4>
                    <p className="text-gray-300 text-sm">5g pós-treino. Auxilia na recuperação e imunidade.</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Cafeína</h4>
                    <p className="text-gray-300 text-sm">200mg pré-treino. Aumenta energia e foco.</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Vitamina D</h4>
                    <p className="text-gray-300 text-sm">2000-4000 UI por dia. Saúde óssea e hormonal.</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-[#D4AF37]/20 border-[#D4AF37]/50 backdrop-blur-sm mt-6">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Shield className="w-8 h-8 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-white font-bold mb-2">⚠️ Importante sobre Suplementação</h3>
                    <p className="text-gray-300 text-sm">
                      Suplementos são complementos, não substitutos de uma boa alimentação. 
                      Consulte um nutricionista antes de iniciar qualquer suplementação. 
                      Comece apenas com os essenciais e adicione outros conforme necessidade.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Biblioteca de Exercícios */}
          <section className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Biblioteca com 80+ Exercícios
              </h2>
              <p className="text-gray-300 text-lg">
                Instruções detalhadas para cada movimento
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-[#D4AF37] mb-2">20+</div>
                  <p className="text-gray-300">Exercícios de Peito</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-[#D4AF37] mb-2">18+</div>
                  <p className="text-gray-300">Exercícios de Costas</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-[#D4AF37] mb-2">22+</div>
                  <p className="text-gray-300">Exercícios de Pernas</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-[#D4AF37] mb-2">20+</div>
                  <p className="text-gray-300">Outros Grupos</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Depoimentos */}
          <section className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                O que nossos alunos dizem
              </h2>
              <p className="text-gray-300 text-lg">
                Histórias reais de transformação
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4">
                    "As dietas e suplementos recomendados fizeram toda diferença. 
                    Ganhei 5kg de massa em 3 meses!"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-full" />
                    <div>
                      <div className="font-semibold text-white">Carlos Mendes</div>
                      <div className="text-sm text-gray-400">Bulking • 3 meses</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4">
                    "Os alongamentos evitaram lesões e os treinos são perfeitos. 
                    Nunca me senti tão bem!"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#8B0000] to-[#B22222] rounded-full" />
                    <div>
                      <div className="font-semibold text-white">Ana Paula</div>
                      <div className="text-sm text-gray-400">Iniciante • 2 meses</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4">
                    "Programa completo! Treinos, dieta, suplementos... 
                    Tudo que eu precisava em um só lugar."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-full" />
                    <div>
                      <div className="font-semibold text-white">Roberto Silva</div>
                      <div className="text-sm text-gray-400">Intermediário • 4 meses</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Pricing */}
          <section className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="bg-[#8B0000]/30 text-[#8B0000] border-[#8B0000]/50 text-sm px-4 py-1 mb-4">
                🎉 Oferta Especial de Lançamento
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Comece sua transformação hoje
              </h2>
              <p className="text-gray-300 text-lg">
                Acesso completo ao FitStart Pro
              </p>
            </div>

            <Card className="bg-gradient-to-br from-[#1a2f4d]/60 to-[#0A1628]/60 border-[#D4AF37]/30 backdrop-blur-sm">
              <CardContent className="p-8 md:p-12">
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <span className="text-2xl text-gray-400 line-through">R$ 97,00</span>
                    <Badge className="bg-[#8B0000] text-white text-lg px-3 py-1">
                      -70% OFF
                    </Badge>
                  </div>
                  <div className="text-6xl font-bold text-[#D4AF37] mb-2">
                    R$ 29,90
                  </div>
                  <p className="text-gray-300 text-lg">
                    Pagamento único • Acesso vitalício
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-6 h-6 text-[#8B0000] flex-shrink-0" />
                    <span className="text-lg">12 treinos completos (6 casa + 6 academia)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-6 h-6 text-[#8B0000] flex-shrink-0" />
                    <span className="text-lg">Rotinas de alongamento pré e pós-treino</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-6 h-6 text-[#8B0000] flex-shrink-0" />
                    <span className="text-lg">5 tipos de dieta personalizadas</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-6 h-6 text-[#8B0000] flex-shrink-0" />
                    <span className="text-lg">Guia completo de suplementação</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-6 h-6 text-[#8B0000] flex-shrink-0" />
                    <span className="text-lg">Biblioteca com 80+ exercícios</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-6 h-6 text-[#8B0000] flex-shrink-0" />
                    <span className="text-lg">Sistema completo de acompanhamento</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-6 h-6 text-[#8B0000] flex-shrink-0" />
                    <span className="text-lg">Atualizações gratuitas para sempre</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <Shield className="w-6 h-6 text-[#8B0000] flex-shrink-0" />
                    <span className="text-lg font-semibold">Garantia de 30 dias</span>
                  </div>
                </div>

                <Button 
                  onClick={() => setScreen("quiz")}
                  size="lg"
                  className="w-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] hover:from-[#B8941F] hover:to-[#D4AF37] text-[#0A1628] text-xl py-8 shadow-2xl shadow-[#D4AF37]/30 hover:scale-105 transition-all font-bold"
                >
                  <Sparkles className="w-6 h-6 mr-3" />
                  Fazer Quiz e Começar Agora
                  <ArrowRight className="w-6 h-6 ml-3" />
                </Button>

                <p className="text-center text-sm text-gray-400 mt-6">
                  🔒 Pagamento 100% seguro • Garantia de 30 dias
                </p>
              </CardContent>
            </Card>
          </section>

          {/* FAQ */}
          <section className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Perguntas Frequentes
              </h2>
            </div>

            <div className="space-y-4">
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">É realmente para iniciantes?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">
                    Sim! Todos os treinos, dietas e orientações foram desenvolvidos especificamente para quem está começando, 
                    com explicações detalhadas e progressão gradual.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Preciso comprar suplementos?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">
                    Não é obrigatório! O guia de suplementação é opcional e serve para quem deseja otimizar resultados. 
                    Você pode ter ótimos resultados apenas com treino e dieta.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">As dietas são personalizadas?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">
                    Sim! Oferecemos 5 tipos de dieta diferentes (Bulking, Cutting, Balanceada, Low Carb e Vegetariana) 
                    para você escolher conforme seu objetivo e estilo de vida.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Como funciona a garantia?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">
                    Você tem 30 dias para testar o FitStart Pro. Se não gostar, devolvemos 100% do seu dinheiro, 
                    sem perguntas.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>

        {/* Footer CTA */}
        <section className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] py-16 mt-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1628] mb-4">
              Pronto para transformar seu corpo?
            </h2>
            <p className="text-xl text-[#0A1628]/80 mb-8 max-w-2xl mx-auto">
              Junte-se a mais de 15.000 pessoas que já começaram sua jornada fitness
            </p>
            <Button 
              onClick={() => setScreen("quiz")}
              size="lg"
              className="bg-[#0A1628] text-[#D4AF37] hover:bg-[#1a2332] text-xl px-12 py-8 shadow-2xl hover:scale-105 transition-all font-bold"
            >
              <Sparkles className="w-6 h-6 mr-3" />
              Começar Minha Transformação
              <ArrowRight className="w-6 h-6 ml-3" />
            </Button>
          </div>
        </section>

        <footer className="border-t border-[#D4AF37]/20 bg-black/30 py-8">
          <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
            <p>© 2024 FitStart Pro. Todos os direitos reservados.</p>
            <p className="mt-2">Transforme seu corpo • Transforme sua vida</p>
          </div>
        </footer>
      </div>
    )
  }

  // QUIZ
  if (screen === "quiz") {
    const questions = [
      {
        step: 1,
        field: "goal" as keyof QuizAnswers,
        question: "Qual é o seu principal objetivo?",
        options: [
          { value: "muscle", label: "Ganhar massa muscular", icon: Dumbbell },
          { value: "lose", label: "Perder peso e definir", icon: Target },
          { value: "health", label: "Melhorar saúde e condicionamento", icon: Trophy },
          { value: "strength", label: "Aumentar força e resistência", icon: Zap }
        ]
      },
      {
        step: 2,
        field: "level" as keyof QuizAnswers,
        question: "Qual é o seu nível de experiência?",
        options: [
          { value: "beginner", label: "Iniciante (nunca treinei)", icon: Users },
          { value: "some", label: "Já treinei algumas vezes", icon: TrendingUp },
          { value: "intermediate", label: "Treino há alguns meses", icon: Award },
          { value: "returning", label: "Estou voltando a treinar", icon: ArrowRight }
        ]
      },
      {
        step: 3,
        field: "location" as keyof QuizAnswers,
        question: "Onde você prefere treinar?",
        options: [
          { value: "home", label: "Em casa (sem equipamentos)", icon: Home },
          { value: "gym", label: "Na academia", icon: Building2 },
          { value: "both", label: "Ambos (flexibilidade)", icon: Sparkles },
          { value: "outdoor", label: "Ao ar livre", icon: Target }
        ]
      },
      {
        step: 4,
        field: "frequency" as keyof QuizAnswers,
        question: "Quantas vezes por semana você pode treinar?",
        options: [
          { value: "2-3", label: "2-3 vezes por semana", icon: Clock },
          { value: "3-4", label: "3-4 vezes por semana", icon: Target },
          { value: "4-5", label: "4-5 vezes por semana", icon: Trophy },
          { value: "5+", label: "5+ vezes por semana", icon: Zap }
        ]
      }
    ]

    const currentQuestion = questions[quizStep - 1]
    const progress = (quizStep / questions.length) * 100

    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A1628] via-[#1a2332] to-[#0A1628] text-white flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                onClick={() => quizStep === 1 ? setScreen("landing") : setQuizStep(quizStep - 1)}
                className="text-white hover:bg-white/10"
              >
                <ChevronRight className="w-4 h-4 rotate-180 mr-2" />
                Voltar
              </Button>
              <Badge className="bg-[#D4AF37]/30 text-[#D4AF37] border-[#D4AF37]/50">
                Pergunta {quizStep} de {questions.length}
              </Badge>
            </div>
            <Progress value={progress} className="h-2 mb-6" />
            <CardTitle className="text-2xl md:text-3xl text-white text-center">
              {currentQuestion.question}
            </CardTitle>
            <CardDescription className="text-center text-gray-300 text-lg mt-2">
              Escolha a opção que melhor descreve você
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentQuestion.options.map((option) => {
              const Icon = option.icon
              return (
                <button
                  key={option.value}
                  onClick={() => handleQuizAnswer(currentQuestion.field, option.value)}
                  className="w-full p-6 bg-white/5 hover:bg-white/10 border-2 border-white/20 hover:border-[#D4AF37]/50 rounded-xl transition-all hover:scale-105 flex items-center gap-4 text-left group"
                >
                  <div className="bg-[#D4AF37]/20 p-4 rounded-lg group-hover:bg-[#D4AF37]/30 transition-all">
                    <Icon className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <div className="flex-1">
                    <div className="text-lg font-semibold text-white">{option.label}</div>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-[#D4AF37] transition-all" />
                </button>
              )
            })}
          </CardContent>
        </Card>
      </div>
    )
  }

  // CHECKOUT
  if (screen === "checkout") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A1628] via-[#1a2332] to-[#0A1628] text-white p-4">
        <div className="max-w-6xl mx-auto py-8">
          <Button
            variant="ghost"
            onClick={() => setScreen("quiz")}
            className="text-white hover:bg-white/10 mb-6"
          >
            <ChevronRight className="w-4 h-4 rotate-180 mr-2" />
            Voltar ao Quiz
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Resumo do Pedido */}
            <div className="space-y-6">
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                    Seu Plano Personalizado
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Objetivo</div>
                    <div className="text-white font-semibold">
                      {quizAnswers.goal === "muscle" && "Ganhar massa muscular"}
                      {quizAnswers.goal === "lose" && "Perder peso e definir"}
                      {quizAnswers.goal === "health" && "Melhorar saúde"}
                      {quizAnswers.goal === "strength" && "Aumentar força"}
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Nível</div>
                    <div className="text-white font-semibold">
                      {quizAnswers.level === "beginner" && "Iniciante"}
                      {quizAnswers.level === "some" && "Alguma experiência"}
                      {quizAnswers.level === "intermediate" && "Intermediário"}
                      {quizAnswers.level === "returning" && "Retornando"}
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Local de Treino</div>
                    <div className="text-white font-semibold">
                      {quizAnswers.location === "home" && "Em casa"}
                      {quizAnswers.location === "gym" && "Academia"}
                      {quizAnswers.location === "both" && "Casa e Academia"}
                      {quizAnswers.location === "outdoor" && "Ao ar livre"}
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Frequência</div>
                    <div className="text-white font-semibold">
                      {quizAnswers.frequency} por semana
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-[#1a2f4d]/60 to-[#0A1628]/60 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">O que está incluído</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>12 treinos completos (6 casa + 6 academia)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Rotinas de alongamento completas</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>5 tipos de dieta personalizadas</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Guia completo de suplementação</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Biblioteca com 80+ exercícios</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span>Sistema de acompanhamento completo</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <Shield className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                    <span className="font-semibold">Garantia de 30 dias</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Formulário de Pagamento */}
            <div className="space-y-6">
              <Card className="bg-[#1a2f4d]/40 border-[#D4AF37]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Finalizar Compra</CardTitle>
                  <CardDescription className="text-gray-300">
                    Preencha seus dados para acessar o FitStart Pro
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-white">Nome Completo</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                        className="bg-white/5 border-white/20 text-white placeholder:text-gray-500 mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-white">E-mail</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu@email.com"
                        className="bg-white/5 border-white/20 text-white placeholder:text-gray-500 mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="card" className="text-white">Número do Cartão</Label>
                      <Input
                        id="card"
                        placeholder="0000 0000 0000 0000"
                        className="bg-white/5 border-white/20 text-white placeholder:text-gray-500 mt-2"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry" className="text-white">Validade</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/AA"
                          className="bg-white/5 border-white/20 text-white placeholder:text-gray-500 mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv" className="text-white">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          className="bg-white/5 border-white/20 text-white placeholder:text-gray-500 mt-2"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/20 pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-gray-300">FitStart Pro - Acesso Vitalício</span>
                      <span className="text-white font-semibold">R$ 29,90</span>
                    </div>
                    <div className="flex items-center justify-between text-xl font-bold mb-6">
                      <span className="text-white">Total</span>
                      <span className="text-[#D4AF37]">R$ 29,90</span>
                    </div>

                    <Button
                      size="lg"
                      className="w-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] hover:from-[#B8941F] hover:to-[#D4AF37] text-[#0A1628] text-lg py-6 shadow-2xl shadow-[#D4AF37]/30 font-bold"
                    >
                      <Shield className="w-5 h-5 mr-2" />
                      Finalizar Compra Segura
                    </Button>

                    <p className="text-center text-xs text-gray-400 mt-4">
                      🔒 Pagamento 100% seguro e criptografado
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#8B0000]/20 border-[#8B0000]/30 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Shield className="w-12 h-12 text-[#8B0000] mx-auto mb-3" />
                  <h3 className="text-white font-bold mb-2">Garantia de 30 Dias</h3>
                  <p className="text-sm text-gray-300">
                    Se você não ficar satisfeito, devolvemos 100% do seu dinheiro. 
                    Sem perguntas, sem complicações.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
