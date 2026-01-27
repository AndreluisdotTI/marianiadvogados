import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "@/assets/city-skyline.jpg";
import logoMariani from "@/assets/logo-mariani.png";

const HeroSection = () => {
  const whatsappNumber = "5561995231195";
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de agendar uma consulta.");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Escritório de Advocacia"
          className="w-full h-full object-cover"
        />
        {/* Dark blue overlay for corporate look */}
        <div className="absolute inset-0 bg-primary/70" />
      </div>

      {/* Content - Minimalist centered logo */}
      <div className="relative z-10 container-premium text-center py-32 lg:py-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center justify-center"
        >
          {/* Logo centralizada */}
          <motion.img
            src={logoMariani}
            alt="Mariani Advogados"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-32 md:h-40 lg:h-48 mb-8"
          />

          {/* Linha decorativa */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-48 md:w-64 h-[2px] bg-primary-foreground/80 mb-8"
          />

          {/* Subtítulo minimalista */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-primary-foreground/90 text-lg md:text-xl tracking-[0.2em] uppercase font-light"
          >
            Advocacia Especializada
          </motion.p>

          {/* CTA Buttons - aparece após scroll ou hover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-16"
          >
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="hero" size="xl">
                Agende sua Consulta
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#sobre"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-primary-foreground/60 hover:text-accent transition-colors"
        >
          <ArrowDown className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
