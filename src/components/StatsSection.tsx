import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 98, suffix: "%", label: "Taxa de Sucesso" },
  { value: 500, suffix: "+", label: "Casos Resolvidos" },
  { value: 10, suffix: "+", label: "Anos de Experiência" },
  { value: 150, suffix: "+", label: "Clientes Satisfeitos" },
];

const CountUp = ({ end, suffix, isInView }: { end: number; suffix: string; isInView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 2000;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, isInView]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 bg-primary/90 overflow-hidden">
      <div className="container-premium" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="text-center"
            >
              <div className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent mb-2">
                <CountUp end={stat.value} suffix={stat.suffix} isInView={isInView} />
              </div>
              <p className="text-primary-foreground/70 text-sm md:text-base uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Awards/Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 pt-12 border-t border-primary-foreground/10"
        >
          <p className="text-center text-primary-foreground/60 text-sm uppercase tracking-widest mb-8">
            Reconhecimentos e Certificações
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {["OAB", "CESA", "IBDFAM", "AASP"].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className="text-accent/60 hover:text-accent transition-colors"
              >
                <span className="font-serif text-2xl md:text-3xl font-bold tracking-wider">
                  {award}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
