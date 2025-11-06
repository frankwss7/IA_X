import React from 'react'
import { Button } from '@/components/ui/button.jsx'
import {
  ArrowRight,
  Brain,
  ChartBarBig,
  CheckCircle2,
  Layers3,
  LineChart,
  Mail,
  MessageCircle,
  Sparkles,
  Workflow,
} from 'lucide-react'
import LogoIAX from '@/assets/MarcaIA-XCromada.png'
import analystWorkspace from '@/assets/ai_future.jpg'
import analystTeam from '@/assets/ai_business.jpg'

const CTA_LINKS = {
  whatsapp: 'https://wa.me/5585992756556?text=Quero%20um%20diagn%C3%B3stico%20do%20Yasmin%20Analyst',
  email: 'mailto:iaxgestao@gmail.com?subject=Diagn%C3%B3stico%20Yasmin%20Analyst',
}

const SectionTitle = ({ eyebrow, title, description }) => (
  <div className="max-w-3xl mx-auto text-center mb-16">
    {eyebrow && <span className="text-sm font-semibold tracking-widest uppercase text-blue-500">{eyebrow}</span>}
    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">{title}</h2>
    {description && <p className="text-lg text-slate-600 leading-relaxed">{description}</p>}
  </div>
)

const HeroSection = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
    <div className="absolute inset-0 opacity-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_60%)]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full"></div>
    </div>

    <div className="relative z-10 container mx-auto px-4 py-20">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2 space-y-8 text-white">
          <img src={LogoIAX} alt="IA-X Gestão e Tecnologia" className="h-20 w-auto drop-shadow-2xl" />
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Yasmin Analyst
              <span className="block text-blue-200">Insights de IA para decisões imediatas</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100">
              Plataforma executiva que conecta dados, modelos proprietários e diagnósticos em tempo real para equipes que
              precisam decidir com velocidade.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-900 font-semibold" asChild>
              <a href={CTA_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
                Solicitar diagnóstico
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-blue-200 text-blue-100 hover:bg-white/10" asChild>
              <a href={CTA_LINKS.email}>
                Agendar apresentação
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-6">
            {[{ label: 'Integrações prontas', value: '12+' }, { label: 'Implantações concluídas', value: '28' }].map((item) => (
              <div key={item.label} className="bg-white/10 rounded-2xl p-4 backdrop-blur border border-white/10">
                <div className="text-3xl font-semibold text-white">{item.value}</div>
                <p className="text-sm text-blue-100 uppercase tracking-widest">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2">
          <div className="bg-white/10 rounded-3xl p-6 backdrop-blur-xl border border-white/20 shadow-2xl">
            <img
              src={analystWorkspace}
              alt="Time analisando dados com IA"
              className="rounded-2xl shadow-xl object-cover w-full h-full"
            />
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-blue-50">
              {["Alertas preditivos", "Dados financeiros", "Operações em tempo real", "Acompanhamento de metas"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

const HighlightsSection = () => {
  const highlights = [
    {
      icon: ChartBarBig,
      title: 'Painéis executivos em 7 dias',
      description: 'Templates validados que se conectam à sua operação e entregam indicadores confiáveis sem desenvolvimento extenso.',
    },
    {
      icon: Brain,
      title: 'Modelos sob medida',
      description: 'Engines proprietárias para previsão de demanda, priorização comercial e análises financeiras com foco em ROI.',
    },
    {
      icon: Workflow,
      title: 'Adoção guiada',
      description: 'Sprints quinzenais com especialistas para garantir uso recorrente e geração de decisões apoiadas por dados.',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          eyebrow="Por que as empresas escolhem"
          title="Resultados rápidos com Yasmin Analyst"
          description="Desenhado para lideranças que precisam traduzir dados em ação imediata sem complexidade técnica."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item) => (
            <div key={item.title} className="bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-lg transition">
              <item.icon className="h-10 w-10 text-blue-500 mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 text-base leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const UseCasesSection = () => {
  const useCases = [
    {
      title: 'Diretoria Comercial',
      description: 'Predição diária de receita, funil integrado ao CRM e alertas automáticos para oportunidades quentes.',
    },
    {
      title: 'Operações e CX',
      description: 'Monitoramento de SLAs, previsão de demanda e recomendações para balancear equipes em tempo real.',
    },
    {
      title: 'Finanças e Controladoria',
      description: 'Fechamentos acelerados com consolidação de múltiplas fontes e análises de margem automatizadas.',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          eyebrow="Casos de uso prioritários"
          title="Onde Yasmin Analyst entrega mais valor"
          description="Mapeamos os fluxos críticos das áreas de receita, operações e finanças para garantir diagnósticos orientados a metas."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {useCases.map((useCase) => (
            <div key={useCase.title} className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur">
              <h3 className="text-2xl font-semibold mb-4">{useCase.title}</h3>
              <p className="text-blue-100 leading-relaxed">{useCase.description}</p>
              <div className="mt-6 flex items-center text-cyan-300 text-sm font-semibold uppercase tracking-widest">
                <span>Plano de ação entregue em 3 semanas</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const ArchitectureDiagram = () => {
  const steps = [
    {
      icon: Layers3,
      title: 'Conectores seguros',
      description: 'Integração com ERP, CRM, planilhas e bases SQL com governança e versionamento de dados.',
    },
    {
      icon: Brain,
      title: 'Modelos proprietários',
      description: 'Modelos de linguagem e algoritmos de previsão configurados para cenários de negócios brasileiros.',
    },
    {
      icon: LineChart,
      title: 'Painéis inteligentes',
      description: 'Dashboards com storytelling automático, simulações e alertas distribuídos por WhatsApp e e-mail.',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          eyebrow="Arquitetura orientada a valor"
          title="Como orquestramos dados, IA e operação"
          description="Uma stack enxuta para entregar insights confiáveis sem depender de equipes técnicas internas."
        />

        <div className="bg-slate-900 text-white rounded-3xl p-10 shadow-xl">
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.title} className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <step.icon className="h-10 w-10 text-cyan-300 mb-4" />
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-blue-100 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="bg-white/10 rounded-2xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold mb-3">Segurança e governança</h4>
              <ul className="space-y-2 text-sm text-blue-100">
                {['Criptografia ponta a ponta', 'Controle de acesso por jornada', 'Logs de auditoria integrados'].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/10 rounded-2xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold mb-3">Entrega contínua de valor</h4>
              <ul className="space-y-2 text-sm text-blue-100">
                {['Workshops executivos mensais', 'Roadmap trimestral com ganhos esperados', 'Benchmarking por segmento'].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const RolloutSection = () => {
  const phases = [
    {
      title: 'Semana 1',
      subtitle: 'Diagnóstico acelerado',
      items: ['Mapeamento de fontes críticas', 'Entrevistas com áreas-chave', 'Definição de hipóteses de ganhos'],
    },
    {
      title: 'Semana 2',
      subtitle: 'Conexão e prototipagem',
      items: ['Integração de dados prioritários', 'Configuração de modelos', 'Construção dos primeiros painéis'],
    },
    {
      title: 'Semana 3',
      subtitle: 'Playbook de decisões',
      items: ['Validação com time executivo', 'Ajustes finos e governança', 'Plano de expansão multiárea'],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          eyebrow="Implantação em sprints"
          title="Fluxo de trabalho enxuto e comprovado"
          description="Cada entrega semanal gera uso imediato e prepara a equipe para operar com autonomia."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {phases.map((phase) => (
            <div key={phase.title} className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
              <div className="text-sm font-semibold text-blue-500 uppercase tracking-widest">{phase.title}</div>
              <h3 className="text-2xl font-semibold text-slate-900 mt-2 mb-4">{phase.subtitle}</h3>
              <ul className="space-y-3 text-slate-600 text-sm">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Sparkles className="h-4 w-4 text-blue-500 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const ResultsSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <div className="grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <SectionTitle
            eyebrow="Depoimentos"
            title="Resultados percebidos pelos clientes"
            description="Executivos que implantaram o Yasmin Analyst relatam clareza nas decisões e aumento de eficiência operacional."
          />
        </div>
        <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl">
          <p className="text-lg leading-relaxed text-blue-100">
            “Em 30 dias conseguimos antecipar rupturas de estoque e priorizar leads com 21% mais chance de conversão. A equipe
            agora inicia reuniões diárias com o painel e os alertas do Yasmin Analyst.”
          </p>
          <div className="mt-6">
            <p className="font-semibold">Diretora Comercial — Varejo Nacional</p>
            <p className="text-sm text-blue-200">Projeto com 5 áreas conectadas</p>
          </div>
        </div>
      </div>
    </div>
  </section>
)

const FinalCTA = () => (
  <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold">Pronto para destravar decisões orientadas por IA?</h2>
        <p className="text-lg text-blue-100">
          Combine diagnóstico executivo, automação de análises e acompanhamento contínuo em um único hub.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-100 font-semibold" asChild>
            <a href={CTA_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              Solicitar diagnóstico agora
              <MessageCircle className="h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
            <a href={CTA_LINKS.email}>
              Receber proposta em 24h
              <Mail className="h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  </section>
)

const HeaderBar = () => (
  <header className="bg-white shadow-sm">
    <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <img src={LogoIAX} alt="Logo IA-X" className="h-12 w-auto" />
        <div>
          <p className="text-sm uppercase tracking-widest text-blue-500 font-semibold">IA-X Gestão e Tecnologia</p>
          <p className="text-slate-600 text-sm">Consultoria e produtos digitais orientados por IA</p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
          <a href={CTA_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
            Solicitar diagnóstico
          </a>
        </Button>
        <Button size="sm" variant="outline" className="border-blue-200 text-blue-600" asChild>
          <a href={CTA_LINKS.email}>
            Falar com especialista
          </a>
        </Button>
      </div>
    </div>
  </header>
)

const YasminAnalyst = () => (
  <div className="bg-slate-50 min-h-screen">
    <HeaderBar />
    <main>
      <HeroSection />
      <HighlightsSection />
      <UseCasesSection />
      <ArchitectureDiagram />
      <RolloutSection />
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="order-2 lg:order-1">
              <img
                src={analystTeam}
                alt="Equipe analisando dashboards"
                className="rounded-3xl shadow-xl w-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl font-bold text-slate-900">Governança que acelera adoção</h2>
              <p className="text-lg text-slate-600">
                O Yasmin Analyst combina rotinas de governança, treinamentos práticos e indicadores compartilhados por canais já
                usados pela sua equipe. Cada rollout acompanha documentação e plano de evolução.
              </p>
              <ul className="space-y-3 text-slate-600 text-base">
                {[
                  'Alertas automatizados enviados por WhatsApp e e-mail',
                  'Trilhas rápidas de capacitação para executivos e analistas',
                  'Base de conhecimento viva com melhores práticas e benchmarks',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-blue-500 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <ResultsSection />
      <FinalCTA />
    </main>
  </div>
)

export default YasminAnalyst
