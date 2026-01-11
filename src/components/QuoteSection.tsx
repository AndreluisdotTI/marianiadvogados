import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";
import team1 from "@/assets/team-1.jpg";

const QuoteSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-primary overflow-hidden">
      <div className="container-premium" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Quote Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Quote className="w-16 h-16 text-accent/30 mb-8" />
            <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-primary-foreground leading-relaxed italic mb-8">
              "A verdadeira advocacia não se mede apenas pelas vitórias, mas pelo
              compromisso inabalável com a justiça e a dignidade de cada cliente."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-accent">
                <img
                  src={team1}
                  alt="Dr. Ricardo Mariani"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-primary-foreground font-semibold">
                  Dr. Ricardo Mariani
                </p>
                <p className="text-primary-foreground/60 text-sm">
                  Sócio Fundador
                </p>
              </div>
            </div>
          </motion.div>

          {/* Decorative Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="aspect-square relative">
              {/* Abstract decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 border border-accent/20 rounded-full" />
              <div className="absolute top-16 right-16 w-48 h-48 border border-accent/30 rounded-full" />
              <div className="absolute top-32 right-32 w-32 h-32 bg-accent/10 rounded-full" />
              
              {/* Stats */}
              <div className="absolute bottom-0 left-0 bg-accent/10 backdrop-blur-sm p-8 rounded-lg border border-accent/20">
                <div className="font-serif text-5xl font-bold text-accent mb-2">
                  98%
                </div>
                <p className="text-primary-foreground/80 text-sm">
                  Taxa de Satisfação
                  <br />
                  dos Clientes
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
