import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import MusicVideo from './components/MusicVideo';
import Lyrics from './components/Lyrics';
import MusicPlayer from './components/MusicPlayer';
import './App.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [hideNav, setHideNav] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [0, 1]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Хедер стає чорним після 50px
      setScrolled(currentScrollY > 50);
      
      // Ховаємо хедер при скролі вниз і показуємо при скролі вверх
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHideNav(true);
      } else {
        setHideNav(false);
      }
      
      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <div className="app">
      {/* Fullscreen Video Background */}
      <div className="video-background">
        <div className="video-container">
          <iframe
            src="https://www.youtube.com/embed/s24NkdR36vM?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=s24NkdR36vM&enablejsapi=1"
            title="Background Video"
            allow="autoplay; encrypted-media"
            allowFullScreen
            loading="lazy"
          />
        </div>
        <div className="video-overlay"></div>
        <div className="video-gradient"></div>
      </div>

      {/* Dynamic Navbar */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''} ${hideNav ? 'navbar-hidden' : ''}`}>
        <div className="nav-logo">
          SKZ
        </div>
        <div className="nav-links">
          <a href="#members" className="nav-link">Members</a>
          <a href="#music" className="nav-link">Music</a>
          <a href="#video" className="nav-link">Video</a>
          <a href="#gallery" className="nav-link">Gallery</a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="hero-section">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hero-subtitle"
          >
            OFFICIAL ARCHIVE
          </motion.div>
          
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            STRAY KIDS
            <span className="hero-title-highlight">EVERYWHERE</span>
            ALL AROUND THE WORLD
          </motion.h1>

          <motion.p 
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            You make Stray Kids stay
          </motion.p>
        </motion.div>

        {/* Latest Comeback Card */}
        <motion.div 
          className="comeback-card"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          whileHover={{ scale: 1.05, y: -10 }}
        >
          <div className="comeback-badge">LATEST COMEBACK</div>
          <div className="comeback-content">
            <h2 className="comeback-title">DO IT</h2>
            <p className="comeback-date">2025.11.21</p>
            <div className="comeback-tracks">
              <span>5 TRACKS</span>
              <span className="separator">•</span>
              <span>TITLE: Do It</span>
            </div>
            <motion.button 
              className="comeback-button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/player')}
            >
              LISTEN NOW →
            </motion.button>
          </div>
          <div className="comeback-glow"></div>
        </motion.div>

        {/* Additional Action Buttons */}
        <motion.div 
          className="action-buttons"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          <motion.button 
            className="action-btn"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/music-video')}
          >
            WATCH MV
          </motion.button>
          <motion.button 
            className="action-btn"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/lyrics')}
          >
            LYRICS
          </motion.button>
        </motion.div>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/music-video" element={<MusicVideo />} />
        <Route path="/lyrics" element={<Lyrics />} />
        <Route path="/player" element={<MusicPlayer />} />
      </Routes>
    </Router>
  );
};

export default App;