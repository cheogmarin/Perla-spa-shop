import { Phone, MapPin, Clock, Instagram, Facebook, MessageCircle, Menu, X, Shield, Heart, ShoppingBag, Scissors, Activity, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, FormEvent } from 'react';

// --- Types ---
interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'Perros' | 'Gatos' | 'Farmacia' | 'Estética';
  image: string;
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#' },
    { name: 'Servicios Médicos', href: '#servicios' },
    { name: 'Spa & Estética', href: '#spa' },
    { name: 'Shop', href: '#shop' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-green text-white py-3 shadow-lg' : 'bg-transparent text-white py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img src="https://i.ibb.co/R42sBk7V/logo-dorado-remove.png" alt="Logo Perla Spa & Shop" className="w-10 h-10 object-contain" referrerPolicy="no-referrer" />
          <span className="font-serif text-lg sm:text-xl font-bold tracking-tight block sm:hidden">Clínica Veterinaria</span>
          <span className="font-serif text-xl font-bold tracking-tight hidden sm:block">Perla Spa & Shop</span>
        </div>

        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-mint-green transition-colors text-sm font-medium uppercase tracking-wider">
              {link.name}
            </a>
          ))}
          <a href="tel:+584248725409" className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold emergency-pulse">
            <Phone size={16} /> EMERGENCIAS 24/7
          </a>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-green p-4 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-white text-lg font-medium border-b border-white/10 pb-2">
                {link.name}
              </a>
            ))}
            <a href="tel:+584248725409" className="bg-red-600 text-white p-4 rounded-lg flex items-center justify-center gap-2 font-bold">
              <Phone size={20} /> LLAMADA DE EMERGENCIA
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.ibb.co/QF7g85rb/veterina-Image-im2wwkim2wwkim2w.png" 
          alt="Clínica Veterinaria Perla Spa & Shop" 
          className="w-full h-full object-cover object-center brightness-50"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Tus Aliados,<br />
            Tu <span className="text-mint-green italic">Mejor Opción</span>.
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-200 max-w-2xl mx-auto">
            Clínica Veterinaria Perla Spa & Shop: Hospitalización de alta complejidad y estética especializada 24/7 en Lechería.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#servicios" className="bg-brand-green hover:opacity-90 text-white px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              <Activity size={20} /> SERVICIOS MÉDICOS
            </a>
            <a href="#spa" className="bg-white hover:bg-gray-100 text-brand-green px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-2 border-2 border-white">
              <Scissors size={20} /> SPA & ESTÉTICA
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white opacity-50">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const medicalServices = [
    { title: 'Consulta Especializada', desc: 'Diagnóstico preciso por expertos en diversas áreas médicas.', icon: <Shield className="text-brand-green" /> },
    { title: 'Cirugía & Hospitalización', desc: 'Quirófanos equipados y monitoreo constante 24/7.', icon: <Activity className="text-brand-green" /> },
    { title: 'Protocolos de Vacunación', desc: 'Esquemas completos para prevenir enfermedades críticas.', icon: <Heart className="text-brand-green" /> },
    { title: 'Planes Preventivos', desc: 'Programas PETS+ para cachorros, adultos y seniors.', icon: <Clock className="text-brand-green" /> },
  ];

  const spaServices = [
    { title: 'Peluquería Profesional', desc: 'Cortes de raza y estilo personalizado con acabado de lujo.' },
    { title: 'Baños Medicados', desc: 'Tratamientos dermatológicos para la salud de la piel.' },
    { title: 'Hidratación Profunda', desc: 'Tratamientos de spa para un pelaje sedoso y brillante.' },
  ];

  return (
    <>
      <section id="servicios" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-green mb-4">Autoridad Clínica</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Equipamiento de vanguardia y especialistas dedicados a la salud integral de su mascota.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {medicalServices.map((s, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl border border-gray-100 bg-gray-50 hover:shadow-xl transition-all"
              >
                <div className="mb-4">{s.icon}</div>
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="spa" className="py-24 bg-spa-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <h2 className="text-4xl md:text-5xl font-bold text-brand-green mb-6">Experiencia Spa & Shop</h2>
              <p className="text-lg text-gray-700 mb-8">
                Más que un baño, es un ritual de relajación. Utilizamos productos premium y técnicas de manejo sin estrés para que su mascota se sienta en un hotel de 5 estrellas.
              </p>
              <div className="space-y-6">
                {spaServices.map((s, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-mint-green flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg">{s.title}</h4>
                      <p className="text-gray-600">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => window.open(`https://wa.me/584248725409?text=${encodeURIComponent('Quiero agendar un servicio de Spa para mi mascota.')}`, '_blank')}
                className="mt-10 bg-brand-green text-white px-8 py-4 rounded-full font-bold hover:opacity-90 transition-all"
              >
                RESERVAR CITA DE SPA
              </button>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600" alt="Grooming" className="rounded-2xl shadow-lg mt-8" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?auto=format&fit=crop&q=80&w=600" alt="Pet Spa" className="rounded-2xl shadow-lg" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const Shop = () => {
  const products: Product[] = [
    { id: '1', name: 'Hills Science Diet Adulto', brand: 'Hills', category: 'Perros', image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=400' },
    { id: '2', name: 'Nexgard Spectra', brand: 'Nexgard', category: 'Farmacia', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400' },
    { id: '3', name: 'Hartz Mejor Cuidado', brand: 'Hartz', category: 'Estética', image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=400' },
    { id: '4', name: 'Hills Felino Interior', brand: 'Hills', category: 'Gatos', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <section id="shop" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-brand-green mb-2">Shop Boutique</h2>
            <p className="text-gray-600">Marcas premium y farmacia especializada para el cuidado diario.</p>
          </div>
          <button className="hidden sm:flex items-center gap-2 text-brand-green font-bold hover:underline">
            VER TODO EL CATÁLOGO <ShoppingBag size={20} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square bg-gray-100">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest text-brand-green">
                  {p.category}
                </div>
              </div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">{p.brand}</p>
              <h3 className="font-bold text-gray-900 group-hover:text-brand-green transition-colors">{p.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contacto" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold text-brand-green mb-8">Visítenos en Lechería</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-brand-green text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Ubicación Exacta</h4>
                  <p className="text-gray-600">58P6+P54 ALCALDIA DE, Lechería 6016, Anzoátegui, Venezuela.</p>
                  <p className="text-brand-green font-medium mt-2">Zona de descarga segura y estacionamiento accesible.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-brand-green text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Disponibilidad</h4>
                  <p className="text-gray-600">Abierto 24 Horas / 365 Días al año.</p>
                  <p className="text-red-600 font-bold mt-1 uppercase text-sm tracking-widest">Atención de Emergencia Inmediata</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-brand-green text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Contacto Directo</h4>
                  <p className="text-gray-600">+58 424-8725409</p>
                  <div className="flex gap-4 mt-4">
                    <a href="https://instagram.com/perlaspashop" className="text-gray-400 hover:text-brand-green transition-colors"><Instagram /></a>
                    <a href="#" className="text-gray-400 hover:text-brand-green transition-colors"><Facebook /></a>
                    <a href="https://wa.me/584248725409" className="text-gray-400 hover:text-brand-green transition-colors"><MessageCircle /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl h-[400px] md:h-auto min-h-[400px] bg-gray-200 relative">
            <iframe 
              src="https://maps.google.com/maps?q=Clínica%20Veterinaria%20Perla%20Spa%20&%20Shop,%20C.A.%20Lechería&t=&z=17&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Clínica Veterinaria Perla Spa & Shop"
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const ReputationSystem = () => {
  const [rating, setRating] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleRating = (value: number) => {
    setRating(value);
  };

  const handleEmailRedirection = () => {
    const subject = encodeURIComponent("Inconformidad con el servicio - Perla Spa & Shop");
    const body = encodeURIComponent("Por favor, describa detalladamente lo sucedido para que nuestra gerencia pueda asistirle de forma personalizada:\n\n---\nFecha: " + new Date().toLocaleDateString() + "\nCalificación: " + rating + " estrellas\n---");
    window.location.href = `mailto:josegmarin2012@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="reputacion" className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-6 md:p-12 rounded-[40px] shadow-xl border border-gray-100"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-green mb-4">
            Tu Opinión nos Importa
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Ayúdanos a seguir brindando el mejor cuidado para tus mascotas. Califica tu experiencia con nosotros.
          </p>

          <div className="flex justify-center gap-2 mb-8">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(null)}
                onClick={() => handleRating(star)}
                className="transition-transform hover:scale-110 focus:outline-none"
              >
                <Star
                  size={40}
                  className={`${
                    (hover || rating || 0) >= star
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  } transition-colors duration-200`}
                />
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {rating && rating >= 4 && (
              <motion.div
                key="positive"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="space-y-6"
              >
                <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                  <p className="text-green-800 font-medium text-lg">
                    ¡Muchas gracias por tu confianza! Nos alegra saber que estás satisfecho.
                  </p>
                  <p className="text-green-700 mt-2">
                    ¿Podrías dedicarnos un minuto para compartir tu experiencia en Google? Ayudaría mucho a otros dueños de mascotas.
                  </p>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Clínica+Veterinaria+Perla+Spa+%26+Shop+Lechería"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-green text-white px-8 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-brand-green/20"
                >
                  <MapPin size={20} />
                  DEJAR RESEÑA EN GOOGLE
                </a>
              </motion.div>
            )}

            {rating && rating <= 3 && !submitted && (
              <motion.div
                key="negative"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="space-y-6"
              >
                <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                  <p className="text-red-800 font-medium text-lg">
                    Lamentamos que tu experiencia no haya sido la mejor.
                  </p>
                  <p className="text-red-700 mt-2">
                    Para que nuestra gerencia pueda investigar tu caso a fondo y ofrecerte una solución formal, por favor envíanos un correo electrónico detallando lo sucedido.
                  </p>
                </div>
                <div className="max-w-lg mx-auto">
                  <button
                    onClick={handleEmailRedirection}
                    className="w-full bg-brand-green text-white py-4 rounded-full font-bold hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    REDACTAR CORREO DE RECLAMO
                  </button>
                  <p className="text-gray-400 text-[10px] mt-4 uppercase tracking-widest">
                    Nota: Al hacer clic se abrirá su aplicación de correo predeterminada.
                  </p>
                </div>
              </motion.div>
            )}

            {rating && rating <= 3 && submitted && (
              <motion.div
                key="submitted"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-brand-green/10 p-8 rounded-2xl border border-brand-green/20"
              >
                <p className="text-brand-green font-bold text-xl">
                  ¡Mensaje recibido!
                </p>
                <p className="text-brand-green/80 mt-2">
                  Gracias por tu honestidad. Nuestro equipo revisará tu caso y te contactaremos si es necesario para mejorar nuestro servicio.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = ({ onPrivacyClick, onTermsClick, onSupportClick }: { onPrivacyClick: () => void; onTermsClick: () => void; onSupportClick: () => void }) => {
  return (
    <footer className="bg-brand-green text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex flex-col items-center justify-center gap-4 mb-8">
          <img src="https://i.ibb.co/mFGttdd4/Logo-original-negro-dorado.png" alt="Logo Perla Spa & Shop" className="w-24 h-24 md:w-32 md:h-32 object-contain" referrerPolicy="no-referrer" />
          <span className="font-serif text-2xl font-bold tracking-tight">Perla Spa & Shop</span>
        </div>
        <p className="text-white/60 text-sm mb-8 max-w-md mx-auto">
          Clínica Veterinaria Perla Spa & Shop, C.A. - Excelencia médica y bienestar estético para los que más amas.
        </p>
        <div className="flex justify-center gap-8 text-xs font-bold uppercase tracking-widest text-white/40 mb-8">
          <button onClick={onPrivacyClick} className="hover:text-white transition-colors">Privacidad</button>
          <button onClick={onTermsClick} className="hover:text-white transition-colors">Términos</button>
          <button onClick={onSupportClick} className="hover:text-white transition-colors">Soporte</button>
        </div>
        <p className="text-white/20 text-[10px] uppercase tracking-[0.2em]">
          © 2026 Perla Spa & Shop. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

const PrivacyModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-brand-green text-white">
              <h2 className="text-2xl font-serif font-bold">Política de Privacidad</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="p-8 overflow-y-auto text-gray-700 space-y-6">
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">1. Información que Recopilamos</h3>
                <p className="text-sm leading-relaxed">
                  Recopilamos datos personales del propietario (nombre, identificación, contacto, dirección) y de la mascota (nombre, especie, raza, historial médico y registros de vacunación) para garantizar una atención integral.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">2. Uso de la Información</h3>
                <p className="text-sm leading-relaxed">
                  Sus datos se utilizan exclusivamente para proveer servicios médicos y de spa, agendar citas, enviar recordatorios de salud preventiva, procesar facturación y coordinar respuestas en situaciones de emergencia 24/7.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">3. Intercambio de Datos con Terceros</h3>
                <p className="text-sm leading-relaxed">
                  Perla Spa & Shop no vende ni alquila su información personal. Solo compartimos datos necesarios con laboratorios externos o especialistas médicos cuando el diagnóstico o tratamiento de su mascota así lo requiera.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">4. Seguridad de los Datos</h3>
                <p className="text-sm leading-relaxed">
                  Implementamos medidas de seguridad técnicas y organizativas para proteger su información contra accesos no autorizados, garantizando que solo el personal médico y administrativo autorizado tenga acceso a los expedientes.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">5. Sus Derechos</h3>
                <p className="text-sm leading-relaxed">
                  Usted tiene derecho a conocer, actualizar y rectificar sus datos personales en cualquier momento. Puede solicitar la revisión de su historial o la actualización de sus datos de contacto directamente en nuestra recepción.
                </p>
              </section>
              <div className="pt-6 text-center">
                <button 
                  onClick={onClose}
                  className="bg-brand-green text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition-all"
                >
                  ENTENDIDO
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const TermsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-brand-green text-white">
              <h2 className="text-2xl font-serif font-bold">Términos y Condiciones</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="p-8 overflow-y-auto text-gray-700 space-y-6">
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">1. Aceptación de los Términos</h3>
                <p className="text-sm leading-relaxed">
                  Al solicitar cualquier servicio médico, de spa o adquirir productos en nuestra tienda, el cliente acepta cumplir con las presentes normas y políticas de la institución.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">2. Servicios Médicos y Emergencias</h3>
                <p className="text-sm leading-relaxed">
                  La clínica ofrece atención de emergencia 24/7. Todo procedimiento quirúrgico o tratamiento invasivo requiere la firma de un consentimiento informado por parte del propietario. En situaciones de riesgo vital inminente, el equipo médico actuará bajo criterio profesional si el dueño no es localizable.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">3. Políticas de Spa y Estética</h3>
                <p className="text-sm leading-relaxed">
                  Es obligatorio que toda mascota cuente con su plan de vacunación al día. El propietario debe informar sobre cualquier condición preexistente (alergias, agresividad o sensibilidad). Nos reservamos el derecho de suspender un servicio si existe riesgo para la mascota o el personal.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">4. Citas y Puntualidad</h3>
                <p className="text-sm leading-relaxed">
                  Las citas de Spa tienen una tolerancia de <strong>30 minutos</strong>. Pasado este tiempo, la cita podrá ser reprogramada para no afectar el flujo de otros pacientes. Cancelaciones deben notificarse con al menos 4 horas de antelación.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">5. Responsabilidad del Propietario</h3>
                <p className="text-sm leading-relaxed">
                  Toda mascota debe ingresar con su respectiva correa, pechera o en transportadora de seguridad. El propietario es responsable de proporcionar información veraz sobre el historial de salud de su mascota.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">6. Pagos y Tarifas</h3>
                <p className="text-sm leading-relaxed">
                  Los servicios deben ser cancelados al momento de la entrega de la mascota o al finalizar la consulta. En casos de hospitalización, se requerirá un depósito inicial según el presupuesto estimado.
                </p>
              </section>
              <div className="pt-6 text-center">
                <button 
                  onClick={onClose}
                  className="bg-brand-green text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition-all"
                >
                  ACEPTAR TÉRMINOS
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const SupportModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-brand-green text-white">
              <h2 className="text-2xl font-serif font-bold">Centro de Soporte</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="p-8 overflow-y-auto text-gray-700 space-y-6">
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">1. Atención de Emergencias 24/7</h3>
                <p className="text-sm leading-relaxed">
                  Para emergencias médicas críticas, comuníquese de inmediato al <strong>+58 424-8725409</strong>. Nuestro equipo de guardia está disponible los 365 días del año para atención hospitalaria y quirúrgica.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">2. Gestión de Citas</h3>
                <p className="text-sm leading-relaxed">
                  ¿Necesita reprogramar o cancelar una cita de Spa o Consulta? Escríbanos vía WhatsApp. Recomendamos notificar cambios con al menos 4 horas de antelación para brindarle una mejor asistencia.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">3. Consultas de Shop Boutique</h3>
                <p className="text-sm leading-relaxed">
                  Para dudas sobre disponibilidad de productos premium, farmacia o accesorios, nuestro equipo de atención al cliente le asistirá de lunes a sábado de 8:00 AM a 6:00 PM.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">4. Sugerencias y Reclamos</h3>
                <p className="text-sm leading-relaxed">
                  Su opinión es vital para nuestra excelencia. Puede enviarnos sus comentarios a través de mensaje directo en Instagram (@perlaspashop) o solicitar hablar con la gerencia en nuestra recepción física.
                </p>
              </section>
              <section>
                <h3 className="text-brand-green font-bold text-lg mb-2">5. Asistencia de Ubicación</h3>
                <p className="text-sm leading-relaxed">
                  Si tiene dificultades para encontrarnos en Lechería o requiere ayuda para ingresar con una mascota en estado crítico, llámenos minutos antes de su llegada y nuestro personal le asistirá en el área de descarga.
                </p>
              </section>
              <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://wa.me/584248725409" 
                  target="_blank"
                  className="bg-brand-green text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition-all text-center flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} /> CONTACTAR POR WHATSAPP
                </a>
                <button 
                  onClick={onClose}
                  className="bg-gray-100 text-gray-700 px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-all"
                >
                  CERRAR
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const PersistentActionBar = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 md:hidden flex bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <a href="tel:+584248725409" className="flex-1 py-4 flex flex-col items-center justify-center gap-1 bg-red-600 text-white">
        <Phone size={20} />
        <span className="text-[10px] font-bold uppercase tracking-widest">Emergencia</span>
      </a>
      <a href="https://wa.me/584248725409?text=Necesito%20asistencia%20inmediata%20para%20una%20emergencia%20en%20Lechería." className="flex-1 py-4 flex flex-col items-center justify-center gap-1 text-brand-green">
        <MessageCircle size={20} />
        <span className="text-[10px] font-bold uppercase tracking-widest">WhatsApp</span>
      </a>
      <a href="#contacto" className="flex-1 py-4 flex flex-col items-center justify-center gap-1 text-brand-green border-l border-gray-100">
        <MapPin size={20} />
        <span className="text-[10px] font-bold uppercase tracking-widest">Ubicación</span>
      </a>
    </div>
  );
};

export default function App() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Shop />
        <Contact />
        <ReputationSystem />
      </main>
      <Footer 
        onPrivacyClick={() => setIsPrivacyOpen(true)} 
        onTermsClick={() => setIsTermsOpen(true)} 
        onSupportClick={() => setIsSupportOpen(true)}
      />
      <PersistentActionBar />
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
      <SupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
    </div>
  );
}
