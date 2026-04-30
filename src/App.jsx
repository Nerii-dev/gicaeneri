import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Play, Pause, Sparkles, Baby, Smile, Home } from 'lucide-react';

// Importando as imagens como .jpeg
import foto1 from './assets/fotos/foto1.jpeg';
import foto2 from './assets/fotos/foto2.jpeg';
import foto3 from './assets/fotos/foto3.jpeg';
import foto4 from './assets/fotos/foto4.jpeg';
import video1 from './assets/fotos/video1.mp4'; // Lembre-se de verificar se o vídeo é .mp4
// import musica from './assets/musica.mp3'; // Descomente quando adicionar a música

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev.slice(-15),
        {
          id: Math.random(),
          left: `${Math.random() * 100}vw`,
          size: Math.random() * 20 + 10,
          duration: Math.random() * 5 + 5
        }
      ]);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hearts-container">
      {hearts.map(heart => (
        <motion.div
          key={heart.id}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{ y: '-10vh', opacity: [0, 1, 0] }}
          transition={{ duration: heart.duration, ease: "linear" }}
          style={{
            position: 'absolute',
            left: heart.left,
            color: '#ffc2d1',
          }}
        >
          <Heart size={heart.size} fill="#ffc2d1" />
        </motion.div>
      ))}
    </div>
  );
};

const Section = ({ children, delay = 0 }) => (
  <motion.section
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.section>
);

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const midias = [
    { tipo: 'img', src: foto1, alt: "Nosso momento 1" },
    { tipo: 'img', src: foto2, alt: "Nosso momento 2" },
    { tipo: 'video', src: video1, alt: "Nossa dancinha" },
    { tipo: 'img', src: foto3, alt: "Nosso momento 3" },
    { tipo: 'img', src: foto4, alt: "Nosso momento 4" },
  ];

  return (
    <div className="app-container">
      <FloatingHearts />
      
      {/* Botão de Música */}
      {/* <audio ref={audioRef} src={musica} loop /> */}
      <button className="music-btn" onClick={toggleMusic} aria-label="Tocar música">
        {isPlaying ? <Pause size={24} /> : <Play size={24} />}
      </button>

      {/* Hero Section */}
      <Section>
        <div className="hero">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
          >
            <Heart size={48} fill="#722f37" color="#722f37" style={{ marginBottom: '20px' }} />
          </motion.div>
          <h1>Para a futura mãe<br/>dos meus filhos</h1>
          <p>
            Ainda não somos pais, mas eu já consigo imaginar o amor, 
            o cuidado e a luz que você vai trazer para a nossa família.
          </p>
        </div>
      </Section>

      {/* Galeria */}
      <Section>
        <h2>Nossas Memórias</h2>
        <p style={{ marginTop: '10px', color: '#666' }}>A base de tudo o que estamos construindo</p>
        <div className="gallery-grid">
          {midias.map((midia, index) => (
            <motion.div 
              key={index} 
              className="polaroid"
              whileHover={{ y: -10 }}
            >
              {midia.tipo === 'img' ? (
                <img src={midia.src} alt={midia.alt} loading="lazy" />
              ) : (
                <video src={midia.src} autoPlay loop muted playsInline />
              )}
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Motivos */}
      <Section>
        <h2>Por que eu te vejo como mãe?</h2>
        <div className="reasons-grid">
          <div className="reason-card">
            <h3><Heart size={20} color="#d4af37" /> O seu carinho</h3>
            <p>O jeito que você cuida de mim e das pessoas ao seu redor me mostra o quão protetora e amorosa você será.</p>
          </div>
          <div className="reason-card">
            <h3><Smile size={20} color="#d4af37" /> Seu sorriso</h3>
            <p>É a luz dos meus dias. Imaginar esse sorriso refletido no rostinho dos nossos filhos é o meu maior sonho.</p>
          </div>
          <div className="reason-card">
            <h3><Sparkles size={20} color="#d4af37" /> Sua paciência</h3>
            <p>A força e a calma que você tem para lidar com a vida fazem de você o porto seguro perfeito para a nossa família.</p>
          </div>
          <div className="reason-card">
            <h3><Home size={20} color="#d4af37" /> Nosso futuro</h3>
            <p>Com você, a palavra "casa" deixou de ser um lugar e virou um sentimento. O lar que vamos construir será incrível.</p>
          </div>
        </div>
      </Section>

      {/* Carta */}
      <Section>
        <div className="letter-section">
          <p className="letter-text">
            Meu amor, talvez esse ainda não seja o nosso Dia das Mães, mas no meu coração eu já consigo enxergar você como a mulher que um dia vai cuidar, amar e iluminar a vida dos nossos filhos.
          </p>
          <p className="letter-text">
            Eu vejo em você a doçura, a força e o carinho que fazem de alguém uma mãe incrível. Cada sorriso seu me faz imaginar o tipo de lar que vamos construir juntos: cheio de amor, risadas, cuidado e companheirismo.
          </p>
          <p className="letter-text">
            Obrigado por ser minha parceira, minha paz e o meu futuro favorito. Eu te amo hoje, amanhã e em todos os dias da nossa história.
          </p>
          
          <div className="signature">
            Com amor, Enrique <Baby size={32} color="#722f37" style={{ verticalAlign: 'middle', marginLeft: '10px' }}/>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Heart size={32} fill="#ffc2d1" color="#ffc2d1" />
        </motion.div>
        <p style={{ marginTop: '15px' }}>Criado com todo o meu amor para você.</p>
      </footer>
    </div>
  );
}

export default App;