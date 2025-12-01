import React, { useEffect, useRef } from 'react';
import { Sparkles, Zap, TrendingUp, ChevronDown } from 'lucide-react';

const Hero = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    // Parallax effect
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const heroContent = document.querySelector('.hero-content');
      if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - scrolled / 600;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const ctaButtons = [
    {
      label: 'INNOVATE',
      icon: Sparkles,
      color: '#06D6A0',
      subtitle: 'Stay ahead with cutting-edge insights',
      href: '#innovate',
    },
    {
      label: 'DIFFERENTIATE',
      icon: TrendingUp,
      color: '#1E88E5',
      subtitle: 'Stand out in crowded markets',
      href: '#differentiate',
    },
    {
      label: 'MOVE FAST',
      icon: Zap,
      color: '#FF5722',
      subtitle: 'Beat competition to market',
      href: '#move-fast',
    },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            opacity: 0.15,
          }}
        />
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          style={{ filter: 'blur(2px)' }}
        >
          {/* Placeholder - user will upload video */}
          <source src="" type="video/mp4" />
        </video>
        {/* Overlay gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%)',
          }}
        />
      </div>

      {/* Collage elements (Innocent style) */}
      <div
        className="collage-block"
        style={{
          width: '300px',
          height: '200px',
          backgroundColor: '#FFD93D',
          top: '10%',
          left: '5%',
          transform: 'rotate(-12deg)',
        }}
      />
      <div
        className="collage-block"
        style={{
          width: '200px',
          height: '250px',
          backgroundColor: '#06D6A0',
          bottom: '15%',
          right: '8%',
          transform: 'rotate(8deg)',
        }}
      />

      {/* Hero Content */}
      <div className="hero-content relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
          style={{ color: '#FFFFFF', fontFamily: 'Space Grotesk' }}
        >
          You discovered us for a reason.
          <br />
          <span style={{ color: '#FFD93D' }}>Which one is it?</span>
        </h1>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-16">
          {ctaButtons.map((cta, index) => {
            const Icon = cta.icon;
            return (
              <a
                key={index}
                href={cta.href}
                className="group relative w-full sm:w-64 px-8 py-6 rounded-3xl font-bold text-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl"
                style={{
                  backgroundColor: cta.color,
                  color: '#FFFFFF',
                  border: '3px solid rgba(255, 255, 255, 0.3)',
                }}
              >
                <div className="flex flex-col items-center">
                  <Icon size={32} className="mb-2" />
                  <span>{cta.label}</span>
                  <span className="text-xs font-normal mt-2 opacity-90">{cta.subtitle}</span>
                </div>
                {/* Hover glow effect */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    boxShadow: `0 0 30px ${cta.color}`,
                  }}
                />
              </a>
            );
          })}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={40} style={{ color: '#FFFFFF' }} />
          <p className="text-white text-sm mt-2">Scroll to explore</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
