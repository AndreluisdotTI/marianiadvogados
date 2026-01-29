import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Instagram, Linkedin, Facebook } from "lucide-react";
import { Button } from "./ui/button";
import logoMariani from "@/assets/logo-mariani.png";

const Footer = () => {
  const socialLinks = [
    { Icon: Instagram, href: "https://www.instagram.com/marianiadvogados/" },
    { Icon: Linkedin, href: "#" },
    { Icon: Facebook, href: "#" },
  ];

  return (
    <footer id="contato" className="bg-primary">
      {/* CTA Section with Map */}
      <div className="container-premium py-20 border-b border-primary-foreground/10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6 leading-tight">
            Entre em <span className="italic text-accent">Contato</span> Hoje
          </h2>
          <p className="text-primary-foreground/70 mb-8 text-lg">
            Agende uma consulta gratuita e descubra como podemos ajudar a defender seus direitos com excelência.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5561995231195?text=Olá! Gostaria de agendar uma consulta."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="hero" size="xl">
                Agende sua Consulta Gratuita
              </Button>
            </a>
            <a
              href="https://wa.me/5561995231195"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="heroOutline" size="xl">
                <Phone className="w-5 h-5" />
                (61) 99523-1195
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Google Maps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full rounded-lg overflow-hidden shadow-elegant"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.7036833731837!2d-47.98261!3d-16.0644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935a331e5e7c8a9f%3A0x123456789!2sQuadra%2010%2C%20Etapa%20A%2C%2041%20-%20Sala%20103%2C%20Valpara%C3%ADso%20de%20Goi%C3%A1s%20-%20GO%2C%2072876-030!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização Mariani Advogados"
            className="grayscale hover:grayscale-0 transition-all duration-500"
          />
        </motion.div>
      </div>

      {/* Footer Content */}
      <div className="container-premium py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img src={logoMariani} alt="Mariani Advogados" className="h-28" />
            </div>
            <p className="text-primary-foreground/70 mb-6 max-w-md leading-relaxed">
              Mais de uma década de excelência jurídica, defendendo seus direitos
              com ética, comprometimento e resultados extraordinários.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors group"
                >
                  <Icon className="w-5 h-5 text-primary-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-primary-foreground mb-6">
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              {["Início", "Sobre", "Como Atuamos", "Áreas de Atuação", "Diferenciais", "Equipe", "FAQ", "Artigos", "Contato"].map(
                (link, index) => (
                  <li key={index}>
                    <a
                      href={`#${link.toLowerCase().replace(/ /g, "-").normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}
                      className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg text-primary-foreground mb-6">
              Contato
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  Quadra 10, Etapa A, 41 - Sala 103
                  <br />
                  Valparaíso de Goiás - GO, 72876-030
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="https://wa.me/5561995231195"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                >
                  (61) 99523-1195
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:contato@marianiadvogados.com"
                  className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                >
                  contato@marianiadvogados.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-premium py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/50 text-sm">
              © 2024 Mariani Advogados. Todos os direitos reservados.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-primary-foreground/50 hover:text-accent transition-colors text-sm"
              >
                Política de Privacidade
              </a>
              <a
                href="#"
                className="text-primary-foreground/50 hover:text-accent transition-colors text-sm"
              >
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
