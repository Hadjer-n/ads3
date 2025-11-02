import React, { useState, useEffect } from 'react';
import './index.css';
import adsLogo from './assets/ADS-removebg-preview.png';
import sc from './assets/SC.jpg';
import SDU from './assets/SDU-removebg-preview.png';
import llm from './assets/LLM&chips.png';
import MH from './assets/Muhammad.jpg';
import PT from './assets/Patrik.jpg';

const Portfolio = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const animateOnScroll = () => {
      const elements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
      
      elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if(elementTop < windowHeight * 0.85) {
          element.classList.add('animate');
        }
      });
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('section[id]').forEach(section => {
      sectionObserver.observe(section);
    });

    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);

    const handleScroll = () => {
      const header = document.querySelector('header');
      if(window.scrollY > 100) {
        header.style.background = 'rgba(10, 25, 47, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
      } else {
        header.style.background = 'rgba(10, 25, 47, 0.9)';
        header.style.backdropFilter = 'blur(5px)';
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', animateOnScroll);
      window.removeEventListener('scroll', handleScroll);
      sectionObserver.disconnect();
    };
  }, []);

  const smoothScroll = (targetId) => {
    const targetElement = document.querySelector(targetId);
    if(targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  const researchers = [
    {
      id: 1,
      name: "Dr. Benaoumeur Senouci",
      title: "Associate Professor, SDU Mechatronics (CIM)",
      image: sc,
      description: "Leading research in AI-driven design systems and computational creativity."
    },
    {
      id: 2,
      name: "Muhammad Saqib Saeed",
      title: "PhD Student",
      image: MH,
      description: "Focusing on LLM-based design automation and intelligent systems."
    },
    {
      id: 3,
      name: "Patrik Drazic",
      title: "Research Engineer",
      image: PT,
      description: "Specializing in embedded AI systems and hardware-software co-design."
    }
  ];

  return (
    <div className="portfolio">
      {/* Header */}
      <header>
        <div className="container nav-container">
          <div className="logo">
            <div className="logo-image">
              <img src={adsLogo} alt="ADS logo" />
            </div>
            <div className="logo-text">
              <div className="lab-name">Agentic Design Synthesis Lab</div>
              <div className="university-name">University of Southern Denmark</div>
            </div>
          </div>
          <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            {['home', 'about', 'researchers', 'research', 'publications'].map((item) => (
              <li key={item}>
                <a 
                  href={`#${item}`} 
                  className={activeSection === item ? 'active' : ''}
                  onClick={(e) => { e.preventDefault(); smoothScroll(`#${item}`); }}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
            <li>
              <a href="https://github.com/NOKHAB-Lab/LLM4VHDL" target="_blank" rel="noopener noreferrer" className="github-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </header>

      {/* Hero Section with Professional Background */}
      <section className="hero" id="home">
        <div className="hero-background">
          <div className="background-logos-pattern">
            <div className="floating-logo-bg" style={{top: '10%', left: '5%', width: '120px', height: '120px', animationDelay: '0s'}}>
              <img src={adsLogo} alt="" />
            </div>
            <div className="floating-logo-bg" style={{top: '60%', left: '8%', width: '100px', height: '100px', animationDelay: '2s'}}>
              <img src={SDU} alt="" />
            </div>
            <div className="floating-logo-bg" style={{top: '25%', right: '7%', width: '110px', height: '110px', animationDelay: '1s'}}>
              <img src={llm} alt="" />
            </div>
            <div className="floating-logo-bg" style={{top: '70%', right: '10%', width: '90px', height: '90px', animationDelay: '3s'}}>
              <img src={adsLogo} alt="" />
            </div>
            <div className="floating-logo-bg" style={{top: '15%', left: '50%', width: '80px', height: '80px', animationDelay: '1.5s'}}>
              <img src={SDU} alt="" />
            </div>
            <div className="floating-logo-bg" style={{top: '80%', left: '45%', width: '95px', height: '95px', animationDelay: '2.5s'}}>
              <img src={llm} alt="" />
            </div>
          </div>
          <div className="gradient-overlay"></div>
        </div>
        
        <div className="container">
          <div className="hero-content-grid">
            {/* Left Column */}
            <div className="hero-column fade-in-left">
              <div className="column-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3>AI-Driven Innovation</h3>
              <p>Leveraging cutting-edge artificial intelligence to revolutionize design processes and creative workflows.</p>
              <div className="column-stats">
                <div className="stat-item">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Researchers</span>
                </div>
              </div>
            </div>

            {/* Center Column */}
            <div className="hero-column hero-column-center fade-in-up">
              <div className="hero-badge">
                <span>Innovation in AI-Driven Design</span>
              </div>
              <h1>
                Pioneering <span className="gradient-text">Agentic AI</span> for Creative Design Synthesis
              </h1>
              <p className="hero-main-text">
                The Agentic Design Synthesis Lab explores the use of agentic LLMs to enhance creativity and design innovation.
              </p>
              <div className="hero-actions">
                <a href="#research" className="btn btn-primary" onClick={(e) => { e.preventDefault(); smoothScroll('#research'); }}>
                  Explore Research
                </a>
                <a href="#publications" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); smoothScroll('#publications'); }}>
                  View Publications
                </a>
              </div>
            </div>

            {/* Right Column */}
            <div className="hero-column fade-in-right">
              <div className="column-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <h3>Future-Ready Solutions</h3>
              <p>Developing intelligent systems that reason, plan, and collaborate to generate adaptive design solutions.</p>
              <div className="column-highlights">
                <div className="highlight-item">
                  <span className="highlight-dot"></span>
                  <span>LLM-Based Design Automation</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-dot"></span>
                  <span>Embedded AI Systems</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-dot"></span>
                  <span>Autonomous Robotics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-header">
            <h2>About Our Lab</h2>
            <p>Advancing the frontier of computational creativity through intelligent systems</p>
          </div>
          <div className="about-content">
            <div className="about-text fade-in-left">
              <p>The Agentic Design Synthesis Lab is dedicated to advancing the field of computational creativity through the development of agentic large language models (LLMs). Our research focuses on creating systems that can reason, plan, and collaborate with human designers to generate innovative and adaptive design solutions.</p>
              <p>We combine cutting-edge AI research with practical design applications, working at the intersection of computer science, cognitive science, and design theory. Our interdisciplinary approach allows us to tackle complex problems in creative domains and develop tools that enhance human creativity rather than replace it.</p>
            </div>
            <div className="about-visual fade-in-right">
              <div className="visual-card">
                <img src={adsLogo} alt="Research Lab" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Researchers Section */}
      <section className="researchers" id="researchers">
        <div className="container">
          <div className="section-header">
            <h2>Our Research Team</h2>
            <p>Meet the brilliant minds behind our innovative research</p>
          </div>
          <div className="researchers-grid">
            {researchers.map((researcher) => (
              <div 
                key={researcher.id}
                className="researcher-card fade-in-up"
              >
                <div className="researcher-image">
                  <img src={researcher.image} alt={researcher.name} />
                </div>
                <div className="researcher-info">
                  <h3>{researcher.name}</h3>
                  <p className="title">{researcher.title}</p>
                  <p>{researcher.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="research-areas" id="research">
        <div className="container">
          <div className="section-header">
            <h2>Research Areas</h2>
            <p>Exploring diverse fields to drive innovation</p>
          </div>
          <div className="areas-grid">
            {[
              {
                title: "LLM Based Design",
                description: "Leveraging Large Language Models to create AI agents that can autonomously reason, plan, and execute complex design tasks."
              },
              {
                title: "HW/SW Embedded AI",
                description: "Developing specialized hardware and software to run AI models directly on devices, enabling efficient and intelligent systems at the edge." 
              },
              {
                title: "Robotics and Autonomous Vehicles", 
                description: "Building intelligent systems that integrate sensors, data, and adaptive behaviors to enable machines to operate and navigate independently in the physical world."
              },
              {
                title: "AI on chip",
                description: "refers to integrating specialized hardware directly onto a microchip to accelerate artificial intelligence tasks."
              }
            ].map((area, index) => (
              <div 
                key={index}
                className="area-card fade-in-up"
              >
                <div className="area-icon">
                  {area.title.charAt(0)}
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="publications" id="publications">
        <div className="container">
          <div className="section-header">
            <h2>Recent Publications</h2>
            <p>Our latest contributions to scientific literature</p>
          </div>
          <div className="publications-list">
            {[
              {
                title: "Estimation of the fuel consumption in autonomous vehicles using machine learning techniques",
                meta: "2025",
                authors: "Ghazli Abdelkader, Senouci M. Benaoumeur, Abid Dhiya Eddine, Bouache Mourad"
              },
              {
                title: "Platform Based DL Applications Design: Autonomous Vehicles Case Study",
                meta: "2025",
                authors: "Aly Allam, Benaoumeur Senouci"
              },
              {
                title: "Fast prototyping of Quantized neural networks on an FPGA edge computing device with Brevitas and FINN",
                meta: "2024",
                authors: "Devansh Chawda, Benaoumeur Senouci"
              }
            ].map((pub, index) => (
              <div 
                key={index} 
                className="publication-item fade-in-up"
              >
                <h3>{pub.title}</h3>
                <div className="publication-meta">{pub.meta}</div>
                <p>{pub.authors}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-about">
              <div className="footer-logo">
                <div className="logo-image">
                  <img src={SDU} alt="SDU LOGO" />
                </div>
                <div className="logo-text" style={{ color: "#ffffff" }}>
                  Southern Denmark University
                </div>
              </div>
              <div className="social-links">
                <a href="https://github.com/NOKHAB-Lab/LLM4VHDL" target="_blank" rel="noopener noreferrer" className="github-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home" onClick={(e) => { e.preventDefault(); smoothScroll('#home'); }}>Home</a></li>
                <li><a href="#about" onClick={(e) => { e.preventDefault(); smoothScroll('#about'); }}>About</a></li>
                <li><a href="#researchers" onClick={(e) => { e.preventDefault(); smoothScroll('#researchers'); }}>Researchers</a></li>
                <li><a href="#research" onClick={(e) => { e.preventDefault(); smoothScroll('#research'); }}>Research Areas</a></li>
                <li><a href="#publications" onClick={(e) => { e.preventDefault(); smoothScroll('#publications'); }}>Publications</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Research Areas</h4>
              <ul>
                <li><a href="#">LLM Based Design</a></li>
                <li><a href="#">HW/SW Embedded AI</a></li>
                <li><a href="#">Robotics and Autonomous Vehicles</a></li>
                <li><a href="#">AI on chip</a></li>
              </ul>
            </div>
          </div>
         
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;