import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Scale, Shield, Award, Users } from "lucide-react";
import officeImage from "@/assets/office-3.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const benefits = [
    { icon: Scale, text: "Atendimento personalizado e dedicado" },
    { icon: Shield, text: "Sigilo absoluto em todos os casos" },
    { icon: Award, text: "Histórico comprovado de vitórias" },
    { icon: Users, text: "Equipe multidisciplinar experiente" },
  ];

  return (
    <section id="sobre" className="section-padding bg-primary overflow-hidden">
      <div className="container-premium">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <img
                src={officeImage}
                alt="Escritório Mariani Advogados"
                className="w-full h-[500px] lg:h-[600px] object-cover rounded-lg shadow-elegant"
              />
              {/* Experience Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 -right-6 lg:-right-10 bg-gradient-to-br from-accent to-[hsl(40_60%_45%)] p-6 lg:p-8 rounded-full shadow-gold flex flex-col items-center justify-center"
              >
                <span className="text-primary font-serif text-3xl lg:text-4xl font-bold">10+</span>
                <span className="text-primary text-xs uppercase tracking-wider font-semibold">Anos</span>
                <span className="text-primary text-[10px] uppercase tracking-wider">Experiência</span>
              </motion.div>
            </div>

            {/* Decorative element */}
            <div className="absolute -z-10 top-8 left-8 w-full h-full border-2 border-accent/30 rounded-lg" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:pl-8"
          >
            <span className="text-accent uppercase tracking-[0.3em] text-sm font-medium">
              Sobre Nós
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mt-4 mb-6 leading-tight">
              Tradição e <span className="italic text-accent">Inovação</span> a
              Serviço da <span className="italic">Justiça</span>
            </h2>
            <p className="text-primary-foreground/80 leading-relaxed mb-8">
              O escritório Mariani Advogados nasceu do compromisso inabalável com a
              excelência jurídica. Há mais de uma década, construímos uma
              reputação sólida baseada em ética, transparência e resultados
              concretos para nossos clientes.
            </p>
            <p className="text-primary-foreground/80 leading-relaxed mb-10">
              Nossa equipe de advogados altamente qualificados combina
              conhecimento técnico aprofundado com uma abordagem humanizada,
              garantindo que cada cliente receba a atenção e dedicação que merece.
            </p>

            {/* Benefits Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <benefit.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-primary-foreground text-sm font-medium">
                    {benefit.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
