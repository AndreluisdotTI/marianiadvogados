import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Linkedin, Mail } from "lucide-react";
import andreMariani from "@/assets/andre-mariani.jpg";
import robson from "@/assets/robson.jpg";
import pedro from "@/assets/pedro.jpg";
import lucas from "@/assets/lucas.png";
import lazaro from "@/assets/lazaro.png";
import adriano from "@/assets/adriano.png";
import rebecaImg from "@/assets/rebeca.jpg";
import thalles from "@/assets/thalles.jpg";

const teamMembers = [
  {
    name: "Dr. André Sampaio Mariani",
    role: "Sócio Fundador",
    specialty: "OAB/DF 45.514",
    image: andreMariani,
  },
  {
    name: "Robson Sousa Gonçalves Cordeiro",
    role: "Sócio - OAB/DF 84.299",
    specialty: "Direito Tributário e Imobiliário",
    image: robson,
  },
  {
    name: "Pedro Gabriel Barbosa da Silva",
    role: "Sócio - OAB/DF 74.698",
    specialty: "Especialista em Processo Civil",
    image: pedro,
  },
  {
    name: "Lucas Cunha Gazineu",
    role: "Sócio - OAB/DF 45.283",
    specialty: "Pós-graduado em Direito do Trabalho e Processo do Trabalho",
    image: lucas,
  },
  {
    name: "Lázaro de Sousa Carvalho",
    role: "Advogado Associado - OAB/DF 72.556",
    specialty: "Pós-graduando em Prática Penal Avançada",
    image: lazaro,
  },
  {
    name: "Adriano Firmino da Silva",
    role: "Advogado Associado - OAB/DF 71.301 | OAB/GO 70.005",
    specialty: "Direito de família e condominial",
    image: adriano,
  },
  {
    name: "Thalles Moreira Silva",
    role: "Advogado Associado - OAB/DF 88.616",
    specialty: "Especialista em Direito Penal e Processo Penal",
    image: thalles,
  },
  {
    name: "Rebecca Ferreira Arantes Miquet Mattioli",
    role: "Gestora Administrativa",
    specialty: "",
    image: rebecaImg,
  },
];

const TeamSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="equipe" className="section-padding bg-primary overflow-hidden">
      <div className="container-premium" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent uppercase tracking-[0.3em] text-sm font-medium">
            Nossa Equipe
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mt-4 leading-tight">
            Conheça Nossos <span className="italic">Advogados</span>
          </h2>
          <p className="text-primary-foreground/70 mt-4 max-w-2xl mx-auto">
            Uma equipe de profissionais dedicados e altamente qualificados, prontos para defender seus interesses com excelência.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full aspect-[3/4] object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-all duration-500 flex items-center justify-center">
                  <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <a
                      href="#"
                      className="w-10 h-10 bg-accent rounded-full flex items-center justify-center hover:bg-accent/80 transition-colors"
                    >
                      <Linkedin className="w-5 h-5 text-primary" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-accent rounded-full flex items-center justify-center hover:bg-accent/80 transition-colors"
                    >
                      <Mail className="w-5 h-5 text-primary" />
                    </a>
                  </div>
                </div>
                {/* Gold accent line */}
                <div className="absolute bottom-0 left-0 h-1 bg-accent w-0 group-hover:w-full transition-all duration-500" />
              </div>

              {/* Info */}
              <div className="text-center">
                <h3 className="font-serif text-xl text-primary-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-accent font-medium text-sm mb-1">
                  {member.role}
                </p>
                <p className="text-primary-foreground/60 text-sm italic">
                  {member.specialty}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
