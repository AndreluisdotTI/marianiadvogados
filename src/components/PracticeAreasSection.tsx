import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Scale, Building2, Users, Briefcase, FileText, Gavel } from "lucide-react";
import { Button } from "./ui/button";

const practiceAreas = [
  {
    icon: Scale,
    title: "Direito Civil",
    description: "Contratos, responsabilidade civil, direito de família e sucessões.",
  },
  {
    icon: Building2,
    title: "Direito Empresarial",
    description: "Societário, fusões e aquisições, contratos comerciais e compliance.",
  },
  {
    icon: Users,
    title: "Direito Trabalhista",
    description: "Defesa empresarial e de empregados, negociações sindicais.",
  },
  {
    icon: Briefcase,
    title: "Direito Tributário",
    description: "Planejamento fiscal, contencioso administrativo e judicial.",
  },
  {
    icon: FileText,
    title: "Direito Imobiliário",
    description: "Transações, regularização fundiária e incorporações.",
  },
  {
    icon: Gavel,
    title: "Contencioso",
    description: "Litígios complexos, arbitragem e mediação de conflitos.",
  },
];

const PracticeAreasSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % (practiceAreas.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + practiceAreas.length - 2) % (practiceAreas.length - 2));
  };

  return (
    <section id="areas" className="section-padding bg-primary overflow-hidden">
      <div className="container-premium" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent uppercase tracking-[0.3em] text-sm font-medium">
            Áreas de Atuação
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mt-4 leading-tight">
            Expertise em <span className="italic">Diversas Áreas</span>
            <br />
            do Direito
          </h2>
        </motion.div>

        {/* Cards Grid - Desktop */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {practiceAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group relative bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-lg p-8 hover:bg-primary-foreground/10 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <area.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-serif text-xl text-primary-foreground mb-3 italic">
                {area.title}
              </h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                {area.description}
              </p>
              <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-accent to-transparent w-0 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Cards Carousel - Mobile */}
        <div className="lg:hidden relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-4"
              animate={{ x: -currentIndex * 100 + "%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {practiceAreas.map((area, index) => (
                <div
                  key={index}
                  className="min-w-full bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-lg p-8"
                >
                  <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                    <area.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl text-primary-foreground mb-3 italic">
                    {area.title}
                  </h3>
                  <p className="text-primary-foreground/70 text-sm leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="heroOutline"
              size="icon"
              onClick={prevSlide}
              className="rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="heroOutline"
              size="icon"
              onClick={nextSlide}
              className="rounded-full"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreasSection;
