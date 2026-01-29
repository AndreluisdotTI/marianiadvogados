import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Como funciona a primeira consulta?",
    answer: "A primeira consulta é uma conversa para entendermos seu caso. Você pode nos procurar presencialmente ou via WhatsApp. Após ouvir sua situação, apresentamos as possíveis estratégias jurídicas e os próximos passos, sempre de forma clara e sem compromisso.",
  },
  {
    question: "Quanto tempo demora um processo judicial?",
    answer: "O tempo varia conforme a complexidade do caso, a área do direito e o volume de processos no tribunal. Na consulta inicial, apresentamos uma estimativa realista baseada em nossa experiência, sempre com transparência sobre os prazos prováveis.",
  },
  {
    question: "Quais são as formas de pagamento dos honorários?",
    answer: "Trabalhamos com diferentes modalidades de pagamento, incluindo honorários fixos, parcelamento e, em alguns casos, contrato de êxito. Cada situação é analisada individualmente para oferecer a melhor condição ao cliente.",
  },
  {
    question: "O escritório atende em quais regiões?",
    answer: "Nosso escritório está localizado em Valparaíso de Goiás, atendendo toda a região do Entorno de Brasília e o Distrito Federal. Para casos específicos, podemos atuar em outras localidades do país.",
  },
  {
    question: "Posso resolver meu caso sem ir à Justiça?",
    answer: "Em muitos casos, sim. Priorizamos soluções extrajudiciais quando possíveis, como mediação, conciliação e acordos diretos. Isso costuma ser mais rápido e econômico. Avaliamos cada situação para indicar o melhor caminho.",
  },
  {
    question: "Como acompanho o andamento do meu processo?",
    answer: "Mantemos comunicação constante com nossos clientes. Você receberá atualizações sempre que houver movimentação importante no seu caso, e pode nos contatar a qualquer momento para esclarecimentos.",
  },
];

const FAQSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="section-padding bg-primary overflow-hidden">
      <div className="container-premium" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Header Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <span className="text-accent uppercase tracking-[0.3em] text-sm font-medium">
              Dúvidas Frequentes
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mt-4 mb-6 leading-tight">
              Perguntas <span className="italic text-accent">Frequentes</span>
            </h2>
            <p className="text-primary-foreground/80 leading-relaxed mb-8">
              Reunimos as principais dúvidas de nossos clientes para ajudá-lo a entender melhor 
              como funciona nosso trabalho. Não encontrou o que procura?
            </p>
            <a
              href="https://wa.me/5561995231195?text=Olá! Tenho uma dúvida sobre os serviços do escritório."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-medium"
            >
              Fale conosco pelo WhatsApp
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-lg px-6 data-[state=open]:bg-primary-foreground/10"
                >
                  <AccordionTrigger className="text-primary-foreground hover:no-underline text-left font-medium py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-primary-foreground/70 leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
