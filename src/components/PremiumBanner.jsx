import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function PremiumBanner({ isAuthenticated, onOpenAuth, setCurrentTab }) {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const bgRef = useRef(null);

  const handleCTA = () => {
    if (isAuthenticated) {
      setCurrentTab('membership');
      setTimeout(() => {
        const element = document.getElementById('membership');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      onOpenAuth('signup');
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content slide/reveal
      gsap.fromTo(textRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Button slide/reveal
      gsap.fromTo(buttonRef.current,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Background slow zoom parallax
      gsap.fromTo(bgRef.current,
        { scale: 1.15 },
        {
          scale: 1.0,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative py-24 md:py-36 bg-[#050505] overflow-hidden border-b border-white/5"
    >
      {/* Background Image with Dark Overlay */}
      <div 
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1600&auto=format&fit=crop')" 
        }}
      />
      {/* Absolute overlay with dark tint */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/85 to-black/60 md:bg-black/75" />
      
      {/* Green grid lines overlay */}
      <div className="absolute inset-8 border border-[#22C55E]/15 pointer-events-none rounded-2xl" />

      <div className="relative max-w-7xl mx-auto px-6 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 z-10">
        <div ref={textRef} className="max-w-2xl">
          <span className="font-sans text-xs tracking-[0.25em] uppercase text-[#22C55E] font-bold mb-4 block">
            STRONGER YOU, BETTER YOU
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
            Elevate Your Potential
          </h2>
          <p className="font-sans text-sm md:text-base text-white/70 max-w-lg leading-relaxed">
            Join SAI FITNESS STUDIO in Otteri, Chennai. Access certified coaches, CrossFit workouts, and custom personal training programs.
          </p>
        </div>
        
        <div ref={buttonRef} className="shrink-0">
          <button
            onClick={handleCTA}
            className="bg-[#22C55E] hover:bg-[#16A34A] text-black px-10 py-4.5 text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:scale-105 active:scale-95 cursor-pointer"
          >
            Join Now
          </button>
        </div>
      </div>
    </section>
  );
}
