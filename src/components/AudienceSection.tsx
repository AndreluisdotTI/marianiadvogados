import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { User, Users, Building } from "lucide-react";
import { Button } from "./ui/button";

const audiences = [
  {
    icon: User,
    title: "Pessoas Físicas",
    description: "Defendemos seus direitos em questões civis, trabalhistas, familiares e patrimoniais com dedicação e acolhimento.",
    examples: ["Ações trabalhistas", "Direito de família", "Contratos pessoais", "Inventários e sucessões"],
  },
  {
    icon: Users,
    title: "Famílias",
    description: "Protegemos o patrimônio familiar e auxiliamos em momentos delicados com sensibilidade e expertise jurídica.",
    examples: ["Planejamento sucessório", "Divórcios e guarda", "Proteção patrimonial", "Mediação familiar"],
  },
  {
    icon: Building,
    title: "Empresas",
    description: "Assessoramos empresas de todos os portes em questões tributárias, contratuais e empresariais.",
    examples: ["Direito tributário", "Contratos comerciais", "Consultoria empresarial", "Contencioso"],
  },
];

const AudienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="publico" className="section-padding bg-secondary overflow-hidden">
      <div className="container-premium" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent uppercase tracking-[0.3em] text-sm font-medium">
            Quem Atendemos
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary mt-4 leading-tight">
            Público <span className="italic">Atendido</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-6">
            Oferecemos assessoria jurídica completa para pessoas físicas, famílias e empresas, 
            sempre com a mesma dedicação e excelência.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {audiences.map((audience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              className="bg-primary text-primary-foreground rounded-lg p-8 hover:shadow-elegant transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
                <audience.icon className="w-8 h-8 text-accent" />
              </div>
              
              <h3 className="font-serif text-2xl mb-4 italic">
                {audience.title}
              </h3>
              
              <p className="text-primary-foreground/80 leading-relaxed mb-6">
                {audience.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {audience.examples.map((example, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-primary-foreground/70">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {example}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/5561995231195?text=Olá! Gostaria de saber mais sobre os serviços do escritório."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="default" size="lg" className="bg-accent text-primary hover:bg-accent/90">
              Solicite uma Análise do Seu Caso
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default AudienceSection;
