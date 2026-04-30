import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Globe, Smartphone, Settings, ShoppingCart, Target, DollarSign, ArrowRight, CheckCircle, Zap, Shield, Rocket, Menu, X, Facebook, Instagram, Linkedin, Mail } from 'lucide-react';
import logo from '../imports/logo.png';
import { SliderSection } from './components/SliderSection';
import { TestimonialsSlider } from './components/TestimonialsSlider';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const whatsappNumber = "5513985994002";
  const whatsappMessage = "Olá! Vim pelo site da Benna Software. Quero mais informações sobre criação de site/app/sistema.";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { icon: Globe, title: "Criação de Sites", description: "Sites profissionais e responsivos", color: "from-blue-600 to-cyan-600" },
    { icon: Smartphone, title: "Aplicativos Mobile", description: "Apps nativos para iOS e Android", color: "from-purple-600 to-pink-600" },
    { icon: Settings, title: "Sistemas Personalizados", description: "Soluções sob medida para seu negócio", color: "from-indigo-600 to-blue-600" },
    { icon: ShoppingCart, title: "E-commerce", description: "Lojas virtuais de alta conversão", color: "from-green-600 to-emerald-600" },
    { icon: Target, title: "Landing Pages", description: "Páginas otimizadas para conversão", color: "from-orange-600 to-red-600" },
    { icon: DollarSign, title: "Páginas de Vendas", description: "Funis de vendas profissionais", color: "from-yellow-600 to-orange-600" }
  ];

  const differentials = [
    { icon: Rocket, title: "Alta Performance", description: "Tecnologia de ponta para máxima velocidade" },
    { icon: Shield, title: "Segurança Total", description: "Proteção avançada dos seus dados" },
    { icon: Zap, title: "Suporte Especializado", description: "Equipe sempre disponível para você" },
    { icon: CheckCircle, title: "Soluções Personalizadas", description: "Cada projeto é único e sob medida" }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-gray-950 to-purple-950"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>
      </div>

      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-gray-950/95 backdrop-blur-lg shadow-2xl border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <motion.img
              src={logo}
              alt="Benna Software"
              className="h-15 sm:h-23 cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => scrollToSection('inicio')}
            />

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('inicio')} className="hover:text-blue-400 transition-colors">Início</button>
              <button onClick={() => scrollToSection('servicos')} className="hover:text-blue-400 transition-colors">Serviços</button>
              <button onClick={() => scrollToSection('portfolio')} className="hover:text-blue-400 transition-colors">Portfólio</button>
              <button onClick={() => scrollToSection('depoimentos')} className="hover:text-blue-400 transition-colors">Depoimentos</button>
              <button onClick={() => scrollToSection('contato')} className="hover:text-blue-400 transition-colors">Contato</button>
              <motion.button
                onClick={() => scrollToSection('contato')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6 py-2 rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Solicitar Orçamento
              </motion.button>
            </nav>

            {/* Mobile Menu Button */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden mt-4 pb-4 flex flex-col gap-4 border-t border-white/10 pt-4"
            >
              <button onClick={() => scrollToSection('inicio')} className="text-left hover:text-blue-400 transition-colors">Início</button>
              <button onClick={() => scrollToSection('servicos')} className="text-left hover:text-blue-400 transition-colors">Serviços</button>
              <button onClick={() => scrollToSection('portfolio')} className="text-left hover:text-blue-400 transition-colors">Portfólio</button>
              <button onClick={() => scrollToSection('depoimentos')} className="text-left hover:text-blue-400 transition-colors">Depoimentos</button>
              <button onClick={() => scrollToSection('contato')} className="text-left hover:text-blue-400 transition-colors">Contato</button>
              <button
                onClick={() => scrollToSection('contato')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-lg text-center"
              >
                Solicitar Orçamento
              </button>
            </motion.nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
              Transformamos ideias em
              <br />
              <span className="font-bold">soluções digitais</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Criação de sites, aplicativos e sistemas sob medida para levar seu negócio ao próximo nível
            </p>

            <motion.button
              onClick={() => scrollToSection('contato')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-5 rounded-xl text-xl shadow-2xl hover:shadow-purple-500/50 inline-flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Rocket className="w-6 h-6" />
              Começar Projeto
              <ArrowRight className="w-6 h-6" />
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 max-w-4xl mx-auto"
          >
            {[
              { value: "50+", label: "Clientes Satisfeitos" },
              { value: "120+", label: "Projetos Entregues" },
              { value: "100%", label: "Qualidade Garantida" }
            ].map((stat, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl">
                <div className="text-4xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl mb-4">
              Nossos <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Serviços</span>
            </h2>
            <p className="text-gray-400 text-lg">Soluções completas para seu negócio digital</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="group relative bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl mb-3">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-950/30 to-purple-950/30">
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl mb-4">
              Por que escolher a <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Benna?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentials.map((diff, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl text-center hover:bg-white/10 transition-all"
              >
                <diff.icon className="w-12 h-12 mx-auto mb-4 text-blue-400" />
                <h3 className="text-xl mb-2">{diff.title}</h3>
                <p className="text-gray-400 text-sm">{diff.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfólio com Slider */}
      <section id="portfolio" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl mb-4">
              Nosso <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Portfólio</span>
            </h2>
            <p className="text-gray-400 text-lg">Projetos que transformaram negócios</p>
          </motion.div>

          <SliderSection />
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-950/30 to-blue-950/30">
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl mb-4">
              O que dizem <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">nossos clientes</span>
            </h2>
          </motion.div>

          <TestimonialsSlider />
        </div>
      </section>

      {/* CTA Final */}
      <section id="contato" className="relative py-32 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl mb-6">
              Pronto para levar seu negócio
              <br />
              para o <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">próximo nível?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12">
              Fale com um especialista e descubra como podemos ajudar você
            </p>

            <motion.button
              onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-6 rounded-xl text-2xl shadow-2xl hover:shadow-purple-500/50 inline-flex items-center gap-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Rocket className="w-8 h-8" />
              Falar com Especialista
              <ArrowRight className="w-8 h-8" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <img src={logo} alt="Benna Software" className="h-20 mb-10" />
              <p className="text-gray-400">Transformando ideias em soluções digitais de sucesso.</p>
            </div>

            <div>
              <h3 className="text-xl mb-4">Contato</h3>
              <div className="space-y-2 text-gray-400">
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  bennasoftware@bennaweb.com
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl mb-4">Redes Sociais</h3>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/bsoftware_br?igsh=MWptbjc3azkxanRvYw==" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-gray-400">
            <p>© 2026 Benna Software. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp phoneNumber={whatsappNumber} message={whatsappMessage} />

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .slick-dots li button:before {
          color: white !important;
        }
        .slick-dots li.slick-active button:before {
          color: #3b82f6 !important;
        }
      `}</style>
    </div>
  );
}