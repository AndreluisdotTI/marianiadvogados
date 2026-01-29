import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import { Button } from "./ui/button";

const articles = [
  {
    category: "Direito Trabalhista",
    title: "Direitos do Trabalhador: O que você precisa saber sobre a rescisão contratual",
    excerpt: "Entenda quais são seus direitos em caso de demissão, incluindo aviso prévio, multa do FGTS e seguro-desemprego.",
    date: "15 Jan 2024",
    readTime: "5 min",
  },
  {
    category: "Direito de Família",
    title: "Guarda Compartilhada: Como funciona e quando é indicada",
    excerpt: "Saiba como funciona a guarda compartilhada, seus benefícios para as crianças e como solicitar.",
    date: "10 Jan 2024",
    readTime: "4 min",
  },
  {
    category: "Direito Tributário",
    title: "Planejamento Tributário: Economia legal para sua empresa",
    excerpt: "Descubra estratégias legais para reduzir a carga tributária da sua empresa e aumentar a competitividade.",
    date: "05 Jan 2024",
    readTime: "6 min",
  },
];

const ArticlesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="artigos" className="section-padding bg-secondary overflow-hidden">
      <div className="container-premium" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-accent uppercase tracking-[0.3em] text-sm font-medium">
              Conteúdo Jurídico
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary mt-4 leading-tight">
              Artigos e <span className="italic">Informações</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mt-4">
              Conteúdos educativos para ajudá-lo a entender melhor seus direitos e o mundo jurídico.
            </p>
          </div>
          <Button variant="outline" className="self-start md:self-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            Ver Todos os Artigos
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group bg-white rounded-lg overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300"
            >
              {/* Category bar */}
              <div className="h-1 bg-accent" />
              
              <div className="p-6">
                <span className="inline-block text-accent text-xs font-semibold uppercase tracking-wider mb-3">
                  {article.category}
                </span>
                
                <h3 className="font-serif text-xl text-primary mb-3 group-hover:text-accent transition-colors leading-tight">
                  {article.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;
