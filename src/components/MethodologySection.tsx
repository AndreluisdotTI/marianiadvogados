import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Search, Target, Shield, Headphones } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Análise Inicial",
    description: "Avaliamos detalhadamente seu caso, identificando os pontos críticos e as melhores estratégias para sua situação específica.",
  },
  {
    number: "02",
    icon: Target,
    title: "Estratégia Jurídica",
    description: "Desenvolvemos um plano de ação personalizado, considerando todos os aspectos legais e as particularidades do seu caso.",
  },
  {
    number: "03",
    icon: Shield,
    title: "Atuação Especializada",
    description: "Executamos a estratégia definida, seja de forma preventiva ou contenciosa, sempre buscando a melhor solução para você.",
  },
  {
    number: "04",
    icon: Headphones,
    title: "Acompanhamento Contínuo",
    description: "Mantemos você informado em cada etapa do processo, com comunicação clara e acessível durante toda a jornada.",
  },
];

const MethodologySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="como-atuamos" className="section-padding bg-secondary overflow-hidden">
      <div className="container-premium" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent uppercase tracking-[0.3em] text-sm font-medium">
            Nosso Método
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary mt-4 leading-tight">
            Como <span className="italic">Atuamos</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-6">
            Um processo estruturado e transparente para garantir os melhores resultados em cada caso.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="relative group"
            >
              {/* Connector line - hidden on last item and mobile */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-accent/40 to-transparent" />
              )}
              
              <div className="relative bg-primary/5 border border-primary/10 rounded-lg p-8 hover:bg-primary/10 transition-all duration-300 h-full">
                {/* Number badge */}
                <div className="absolute -top-4 left-6 bg-accent text-primary font-bold text-sm px-3 py-1 rounded">
                  {step.number}
                </div>
                
                <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-6 mt-2 group-hover:bg-accent/20 transition-colors">
                  <step.icon className="w-7 h-7 text-accent" />
                </div>
                
                <h3 className="font-serif text-xl text-primary mb-3 italic">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
