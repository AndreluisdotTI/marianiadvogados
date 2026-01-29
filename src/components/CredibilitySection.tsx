import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Briefcase, Clock } from "lucide-react";
import { Button } from "./ui/button";

const stats = [
  {
    icon: Clock,
    value: "10+",
    label: "Anos de Atuação",
    description: "Experiência consolidada",
  },
  {
    icon: Users,
    value: "500+",
    label: "Clientes Atendidos",
    description: "Pessoas e empresas",
  },
  {
    icon: Briefcase,
    value: "1000+",
    label: "Casos Resolvidos",
    description: "Com êxito comprovado",
  },
  {
    icon: Award,
    value: "98%",
    label: "Satisfação",
    description: "Dos nossos clientes",
  },
];

const CredibilitySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-primary overflow-hidden relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 border border-accent/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] border border-accent/20 rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-premium relative" ref={ref}>
        {/* Quote and CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-primary-foreground leading-relaxed italic max-w-4xl mx-auto mb-8">
            "Nosso compromisso é transformar a complexidade jurídica em soluções claras e efetivas, 
            sempre priorizando os interesses de quem confia em nosso trabalho."
          </blockquote>
          <div className="w-16 h-[2px] bg-accent mx-auto mb-8" />
          <p className="text-accent font-semibold uppercase tracking-wider text-sm">
            Mariani Advogados — Desde 2014
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="text-center bg-primary-foreground/5 border border-primary-foreground/10 rounded-lg p-8"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-7 h-7 text-accent" />
              </div>
              <div className="font-serif text-4xl font-bold text-accent mb-1">
                {stat.value}
              </div>
              <div className="text-primary-foreground font-medium mb-1">
                {stat.label}
              </div>
              <div className="text-primary-foreground/60 text-sm">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <p className="text-primary-foreground/80 mb-6">
            Pronto para ter uma equipe jurídica comprometida com seus resultados?
          </p>
          <a
            href="https://wa.me/5561995231195?text=Olá! Gostaria de agendar uma consulta com o escritório."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="hero" size="xl">
              Fale com um Advogado
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CredibilitySection;
