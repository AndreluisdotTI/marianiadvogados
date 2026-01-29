import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { UserCheck, MessageCircle, GraduationCap, Heart } from "lucide-react";

const differentials = [
  {
    icon: UserCheck,
    title: "Atendimento Personalizado",
    description: "Cada cliente é único. Dedicamos atenção individual para entender suas necessidades e oferecer soluções sob medida.",
  },
  {
    icon: MessageCircle,
    title: "Comunicação Clara",
    description: "Mantemos você sempre informado, explicando cada etapa do processo de forma simples e acessível, sem juridiquês.",
  },
  {
    icon: GraduationCap,
    title: "Especialização Prática",
    description: "Nossa equipe combina conhecimento teórico profundo com experiência prática em tribunais e negociações.",
  },
  {
    icon: Heart,
    title: "Ética e Responsabilidade",
    description: "Atuamos com integridade e transparência, construindo relações de confiança duradouras com nossos clientes.",
  },
];

const DifferentialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="diferenciais" className="section-padding bg-primary overflow-hidden">
      <div className="container-premium" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent uppercase tracking-[0.3em] text-sm font-medium">
              Por Que Nos Escolher
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mt-4 mb-6 leading-tight">
              Nossos <span className="italic text-accent">Diferenciais</span>
            </h2>
            <p className="text-primary-foreground/80 leading-relaxed mb-8">
              O que nos diferencia é o compromisso genuíno com cada cliente. Não tratamos processos como números, 
              mas como histórias de pessoas que merecem ser ouvidas e defendidas com excelência.
            </p>
            
            {/* Trust indicators */}
            <div className="flex flex-wrap gap-6 text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-sm">Mais de 10 anos de experiência</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-sm">Centenas de casos resolvidos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-sm">Clientes satisfeitos</span>
              </div>
            </div>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {differentials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-lg p-6 hover:bg-primary-foreground/10 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-serif text-lg text-primary-foreground mb-2 italic">
                  {item.title}
                </h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
