import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Importación estructurada de imágenes locales
import img1 from './assets/img/Portafolio_Mishu_page-0001.jpg';
import img2 from './assets/img/Portafolio_Mishu_page-0002.jpg';
import img3 from './assets/img/Portafolio_Mishu_page-0003.jpg';
import img4 from './assets/img/Portafolio_Mishu_page-0004.jpg';
import img5 from './assets/img/Portafolio_Mishu_page-0005.jpg';
import img6 from './assets/img/Portafolio_Mishu_page-0006.jpg';
import img7 from './assets/img/Portafolio_Mishu_page-0007.jpg';
import img8 from './assets/img/Portafolio_Mishu_page-0008.jpg';
import img9 from './assets/img/Portafolio_Mishu_page-0009.jpg';
import img10 from './assets/img/Portafolio_Mishu_page-0010.jpg';
import img11 from './assets/img/Portafolio_Mishu_page-0011.jpg';
import img12 from './assets/img/Portafolio_Mishu_page-0012.jpg';
import img13 from './assets/img/Portafolio_Mishu_page-0013.jpg';
import img14 from './assets/img/Portafolio_Mishu_page-0014.jpg';
import img15 from './assets/img/Portafolio_Mishu_page-0015.jpg';
import img16 from './assets/img/Portafolio_Mishu_page-0016.jpg';
import img17 from './assets/img/Portafolio_Mishu_page-0017.jpg';
import img18 from './assets/img/Portafolio_Mishu_page-0018.jpg';
import img19 from './assets/img/Portafolio_Mishu_page-0019.jpg';
import img20 from './assets/img/Portafolio_Mishu_page-0020.jpg';
import img21 from './assets/img/Portafolio_Mishu_page-0021.jpg';
import img22 from './assets/img/Portafolio_Mishu_page-0022.jpg';
import img23 from './assets/img/Portafolio_Mishu_page-0023.jpg';

const PORTFOLIO_IMAGES = [
  img1, img2, img3, img4, img5, img6, img7, img8, img9, img10,
  img11, img12, img13, img14, img15, img16, img17, img18, img19, img20,
  img21, img22, img23
];

const THEMES = {
  dark: {
    name: 'DARK MATRIX', bg: 'bg-[#0a0a0a]', text: 'text-[#ededed]', textMuted: 'text-[#888]',
    border: 'border-[#222]', accent: 'text-[#7DF67E]', badge: 'bg-[#111] border-[#333]',
    cardBg: 'bg-[#111]', titleColor: 'text-white', modalOverlay: 'bg-black/95'
  },
  earth: {
    name: 'EARTH & TERRACOTTA', bg: 'bg-[#DFD5C9]', text: 'text-[#6F604C]', textMuted: 'text-[#BF8362]',
    border: 'border-[#C9A990]', accent: 'text-[#A53720]', badge: 'bg-[#F2EFE9] border-[#C9A990]',
    cardBg: 'bg-[#F2EFE9]', titleColor: 'text-[#6F604C]', modalOverlay: 'bg-[#1C1610]/95'
  },
  ocean: {
    name: 'NAVY & TEAL', bg: 'bg-[#F8F7F4]', text: 'text-[#2F4358]', textMuted: 'text-[#5A7C8E]',
    border: 'border-[#C7D8E4]', accent: 'text-[#5A7C8E]', badge: 'bg-[#F5EFEB] border-[#C7D8E4]',
    cardBg: 'bg-[#F5EFEB]', titleColor: 'text-[#2F4358]', modalOverlay: 'bg-[#121B24]/95'
  }
};

const CONTENT = {
  es: {
    heroDesc: 'Diseñadora gráfica enfocada en crear identidades visuales memorables, empaques premium y experiencias digitales de alto nivel. Experimentando con la forma, la retícula y la tipografía.',
    status: 'DISPONIBLE PARA PROYECTOS', selectedWork: 'TRABAJOS SELECCIONADOS',
    servicesTitle: 'SERVICIOS', connectTitle: 'CONECTEMOS',
    aboutDesc: 'Me especializo en conceptualizar y ejecutar ecosistemas de diseño completos. Mi enfoque se centra en el minimalismo, estructuras de retícula fuertes y sistemas tipográficos precisos para que las marcas transmitan su verdadera esencia.',
  },
  en: {
    heroDesc: 'Graphic designer crafting memorable visual identities, premium packaging, and high-end digital experiences. Experimenting with form, grid, and typography.',
    status: 'AVAILABLE FOR FREELANCE', selectedWork: 'SELECTED WORK',
    servicesTitle: 'SERVICES', connectTitle: "LET'S CONNECT",
    aboutDesc: 'I specialize in conceptualizing and executing complete design ecosystems. My approach focuses on minimalism, strong grid structures, and precise typographic systems to make brands voice their true essence.',
  }
};

const PROJECTS = [
  {
    id: '01',
    title: 'BRANDING IDENTITY — STUDIO CORE',
    category: { es: 'Identidad Visual / Editorial', en: 'Visual Identity / Editorial' },
    year: '2026',
    images: [PORTFOLIO_IMAGES[0], PORTFOLIO_IMAGES[1], PORTFOLIO_IMAGES[2], PORTFOLIO_IMAGES[3]]
  },
  {
    id: '02',
    title: 'PACKAGING DESIGN — AMBAR SPIRITS',
    category: { es: 'Empaque / Dirección de Arte', en: 'Packaging / Art Direction' },
    year: '2026',
    images: [PORTFOLIO_IMAGES[4], PORTFOLIO_IMAGES[5], PORTFOLIO_IMAGES[6], PORTFOLIO_IMAGES[7]]
  },
  {
    id: '03',
    title: 'DIGITAL CAMPAIGN — NEXUS',
    category: { es: 'Diseño UI / Motion Graphics', en: 'UI Design / Motion Graphics' },
    year: '2025',
    images: [PORTFOLIO_IMAGES[8], PORTFOLIO_IMAGES[9], PORTFOLIO_IMAGES[10], PORTFOLIO_IMAGES[11]]
  },
  {
    id: '04',
    title: 'EDITORIAL & VISUAL SYSTEMS',
    category: { es: 'Diseño Editorial / Dirección de Arte', en: 'Editorial Design / Art Direction' },
    year: '2026',
    images: PORTFOLIO_IMAGES.slice(12)
  }
];

/* ==========================================================================
   VARIACIONES CINEMÁTICAS REPETIBLES (ENTRAN Y SALEN AL SUBIR/BAJAR SCROLL)
   ========================================================================== */
/* ==========================================================================
   VARIACIONES DE SCROLL MÁS AGRESIVAS Y NOTORIAS (SUBIR Y BAJAR)
   ========================================================================== */
const getScrollVariant = (index) => {
  const mod = index % 4;
  
  // Usamos una configuración de resorte (spring) con más fuerza (stiffness) 
  // para que el rebote y el movimiento se noten al instante al mover el scroll
  const springConfig = { type: 'spring', stiffness: 65, damping: 12, mass: 1.2 };

  if (mod === 0) {
    // 1. Entrada lateral dramática con rotación e inclinación pronunciada
    return {
      hidden: { opacity: 0, x: -200, rotate: -15, scale: 0.75, y: 50 },
      visible: { opacity: 1, x: 0, rotate: 0, scale: 1, y: 0, transition: springConfig }
    };
  } else if (mod === 1) {
    // 2. Entrada derecha simétrica pronunciada
    return {
      hidden: { opacity: 0, x: 200, rotate: 15, scale: 0.75, y: 50 },
      visible: { opacity: 1, x: 0, rotate: 0, scale: 1, y: 0, transition: springConfig }
    };
  } else if (mod === 2) {
    // 3. Efecto Volteo 3D en eje X (Efecto persiana cinemática)
    return {
      hidden: { opacity: 0, y: 180, rotateX: 55, scale: 0.7, rotateY: -10 },
      visible: { opacity: 1, y: 0, rotateX: 0, scale: 1, rotateY: 0, transition: springConfig }
    };
  } else {
    // 4. Efecto de caída elástica desde arriba con rotación
    return {
      hidden: { opacity: 0, y: -180, scale: 1.2, rotateX: -30, rotateY: 10 },
      visible: { opacity: 1, y: 0, scale: 1, rotateX: 0, rotateY: 0, transition: springConfig }
    };
  }
};

export default function App() {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [currentTheme, setCurrentTheme] = useState('dark');
  const [currentLang, setCurrentLang] = useState('es');
  const [activeModalImage, setActiveModalImage] = useState(null);

  const theme = THEMES[currentTheme];
  const text = CONTENT[currentLang];

  // Bloqueo de scroll nativo para el modal
  useEffect(() => {
    document.body.style.overflow = activeModalImage ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeModalImage]);

  // Cerrar con Escape
  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === 'Escape') setActiveModalImage(null); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} font-sans antialiased transition-colors duration-500 overflow-x-hidden`}>
      
      {/* SELECTOR FLOTANTE DE TEMAS */}
      <div className={`fixed bottom-6 right-6 z-40 p-2 ${theme.badge} border rounded-md shadow-xl flex gap-1 font-mono text-[10px]`}>
        <button onClick={() => setCurrentTheme('dark')} className={`px-2 py-1 rounded-sm transition-all ${currentTheme === 'dark' ? 'bg-white text-black font-bold' : 'hover:opacity-70'}`}>DARK</button>
        <button onClick={() => setCurrentTheme('earth')} className={`px-2 py-1 rounded-sm transition-all ${currentTheme === 'earth' ? 'bg-[#A53720] text-white font-bold' : 'hover:opacity-70'}`}>EARTH</button>
        <button onClick={() => setCurrentTheme('ocean')} className={`px-2 py-1 rounded-sm transition-all ${currentTheme === 'ocean' ? 'bg-[#2F4358] text-white font-bold' : 'hover:opacity-70'}`}>OCEAN</button>
      </div>

      {/* HEADER / NAV */}
      <header className={`border-b ${theme.border} p-6 flex flex-col md:flex-row justify-between items-start md:items-center text-[11px] tracking-widest ${theme.textMuted} font-mono`}>
        <div className="flex items-center gap-4">
          <div><span className={`${theme.accent} font-mono animate-pulse mr-1`}>●</span> MOOD: {theme.name}</div>
          <div className="border-l pl-4 border-gray-700 flex gap-2">
            <button onClick={() => setCurrentLang('es')} className={`hover:text-white transition-colors ${currentLang === 'es' ? 'text-white font-bold underline' : ''}`}>ES</button>
            <span>/</span>
            <button onClick={() => setCurrentLang('en')} className={`hover:text-white transition-colors ${currentLang === 'en' ? 'text-white font-bold underline' : ''}`}>EN</button>
          </div>
        </div>
        <div className="mt-2 md:mt-0 font-bold">MISHEL ESCALERAS — PORTFOLIO 2026©</div>
        <div className="mt-2 md:mt-0 space-x-6">
          <a href="#work" className={`hover:${theme.titleColor} transition-colors`}>{currentLang === 'es' ? 'TRABAJO' : 'WORK'}</a>
          <a href="#about" className={`hover:${theme.titleColor} transition-colors`}>{currentLang === 'es' ? 'PERFIL' : 'ABOUT'}</a>
          <a href="https://wa.me/593984647279" target="_blank" rel="noreferrer" className={`hover:${theme.titleColor} transition-colors text-emerald-500 font-bold`}>WHATSAPP</a>
        </div>
      </header>

   {/* HERO SECTION ANIMADO */}
      <main className="px-6 py-20 md:py-32 max-w-7xl mx-auto">
        <motion.section 
          initial="hidden"
          animate="visible"
          // El staggerChildren hace que los elementos hijos se animen uno tras otro con un desfase de 0.2 segundos
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2, delayChildren: 0.1 }
            }
          }}
          className="mb-24 md:mb-40"
        >
          {/* 1. Animación para el Nombre Principal con el Gradiente Fluyente */}
          <motion.h1 
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.95 },
              visible: { 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: { type: 'spring', stiffness: 50, damping: 15 } 
              }
            }}
            className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-none bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-flow uppercase"
          >
            MISHEL ESCALERAS
          </motion.h1>

          {/* 2. Animación para el Párrafo Descriptivo */}
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { 
                opacity: 1, 
                y: 0,
                transition: { duration: 0.8, ease: 'easeOut' }
              }
            }}
            className={`text-xl sm:text-2xl md:text-3xl font-light ${theme.textMuted} mt-6 max-w-3xl leading-relaxed`}
          >
            {text.heroDesc}
          </motion.p>

          {/* 3. Animación para las Etiquetas de Estado y Ubicación */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { 
                opacity: 1, 
                y: 0,
                transition: { duration: 0.5 }
              }
            }}
            className="mt-8 flex flex-wrap gap-3 font-mono text-[10px]"
          >
            <span className={`px-3 py-1 border ${theme.badge} rounded-full`}>
              {text.status}
            </span>
            <span className={`px-3 py-1 border ${theme.badge} rounded-full`}>
              QUITO, EC
            </span>
          </motion.div>
        </motion.section>

        {/* PROJECTS SECTION */}
        <section id="work" className={`border-t ${theme.border} pt-12`}>
          <div className={`flex justify-between items-center mb-12 text-xs tracking-widest ${theme.textMuted} font-mono`}>
            <span>{text.selectedWork}</span>
            <span>({PROJECTS.length})</span>
          </div>

          <div className="space-y-24 md:space-y-44">
            {PROJECTS.map((project) => {
              const isAnotherProjectHovered = hoveredProject !== null && hoveredProject !== project.id;
              
              return (
                <div 
                  key={project.id}
                  className={`group relative block border-b ${theme.border} pb-16 transition-opacity duration-300 ${
                    isAnotherProjectHovered ? 'opacity-20' : 'opacity-100'
                  }`}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  {/* Encabezado del Proyecto */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start mb-12">
                    <div className={`md:col-span-2 font-mono text-sm ${theme.textMuted} group-hover:${theme.accent} transition-colors`}>
                      {project.id} / {project.year}
                    </div>
                    <div className="md:col-span-8">
                      <h2 className={`text-2xl sm:text-4xl font-bold tracking-tight ${theme.titleColor} group-hover:translate-x-3 transition-transform duration-300`}>
                        {project.title}
                      </h2>
                      <p className={`text-xs ${theme.textMuted} mt-2 font-mono tracking-wider`}>
                        {project.category[currentLang]}
                      </p>
                    </div>
                    <div className="md:col-span-2 flex md:justify-end items-center h-full pt-2 md:pt-0">
                      <span className={`text-xl transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform ${theme.textMuted} group-hover:${theme.accent}`}>↗</span>
                    </div>
                  </div>

                  {/* CONTENEDOR CON PERSPECTIVA 3D ACTIVADA EN EL SCROLL */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-8 [perspective:1400px] select-none">
                    {project.images.map((imgUrl, index) => {
                      const scrollVariants = getScrollVariant(index);
                      
                      return (
                        <motion.div 
                          key={index} 
                          initial="hidden"
                          whileInView="visible"
                          // AL QUITAR "once: true", las animaciones se ejecutan tanto al bajar como al subir de forma infinita
                          viewport={{ once: false, amount: 0.15 }} 
                          variants={scrollVariants}
                          whileHover={{ scale: 1.03, z: 30, rotateY: index % 2 === 0 ? 4 : -4 }}
                          onClick={() => setActiveModalImage(imgUrl)}
                          className={`overflow-hidden rounded-sm ${theme.cardBg} aspect-[4/3] shadow-2xl origin-center cursor-zoom-in relative group/img border ${theme.border}`}
                          style={{ transformStyle: 'preserve-3d' }}
                        >
                          {/* Capa Hover */}
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                            <span className="text-white font-mono text-xs tracking-widest bg-black/70 px-4 py-2 border border-white/20 rounded-xs">
                              {currentLang === 'es' ? 'EXPANDIR FOTO' : 'VIEW FULLSCREEN'}
                            </span>
                          </div>

                          <img 
                            src={imgUrl} 
                            alt={`${project.title} - vista ${index + 1}`}
                            className="w-full h-full object-cover opacity-90 group-hover/img:opacity-100 transition-all duration-500 grayscale-[40%] group-hover/img:grayscale-0"
                            loading="lazy"
                          />
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ABOUT & CONTACT SECTION */}
        <section id="about" className={`mt-32 md:mt-48 border-t ${theme.border} pt-16 grid grid-cols-1 md:grid-cols-12 gap-8`}>
          <div className="md:col-span-4 font-mono text-xs tracking-widest text-gray-500">ABOUT & CAPABILITIES</div>
          <div className="md:col-span-8 space-y-6 text-lg">
            <p className="font-light leading-relaxed">{text.aboutDesc}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 text-sm font-mono">
              <div>
                <h4 className={`${theme.titleColor} text-xs font-bold mb-3 tracking-wider`}>{text.servicesTitle}</h4>
                <div className={`${theme.textMuted} space-y-1`}>
                  <p>Art Direction / Dirección de Arte</p>
                  <p>Brand Strategy / Estrategia de Marca</p>
                  <p>Packaging Design / Diseño de Empaques</p>
                  <p>Editorial Design / Diseño Editorial</p>
                </div>
              </div>
              <div>
                <h4 className={`${theme.titleColor} text-xs font-bold mb-3 tracking-wider`}>{text.connectTitle}</h4>
                <div className="space-y-2">
                  <p>
                    <a href="https://wa.me/593984647279" target="_blank" rel="noreferrer" className="text-emerald-500 font-bold hover:underline block">
                      WhatsApp: +593 98 464 7279 ↗
                    </a>
                  </p>
                  <p><a href="mailto:escaleras.carol@gmail.com" className={`hover:${theme.titleColor} text-gray-400 underline block`}>escaleras.carol@gmail.com</a></p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* VISUALIZADOR MODAL */}
      <AnimatePresence>
        {activeModalImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalImage(null)}
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12 ${theme.modalOverlay} backdrop-blur-xs cursor-zoom-out`}
          >
            <div className="absolute top-6 right-6 font-mono text-xs text-white/50 tracking-widest hidden sm:block">
              [ ESC TO CLOSE ]
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[85vh] flex justify-center items-center"
            >
              <img
                src={activeModalImage}
                alt="Fullscreen view"
                className="w-full h-full object-contain max-h-[85vh] shadow-2xl rounded-xs"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className={`p-8 text-center text-[10px] font-mono ${theme.textMuted} border-t ${theme.border} mt-20`}>
        DESIGNED FOR MISHEL ESCALERAS — BUILT WITH PRECISION & CODE © 2026
      </footer>
    </div>
  );
}