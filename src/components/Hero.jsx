import React, { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';

export default function Hero({ isAuthenticated, onOpenAuth, setCurrentTab }) {
  const containerRef = useRef(null);
  const welcomeRef = useRef(null);
  const headingRef = useRef(null);
  const headingLine1Ref = useRef(null);
  const headingLine2Ref = useRef(null);
  const quoteRef = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);
  const imageRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const contentWrapperRef = useRef(null);

  const handleExploreMembership = () => {
    const element = document.getElementById('membership');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCTA = () => {
    if (isAuthenticated) {
      handleExploreMembership();
    } else {
      onOpenAuth('signup');
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(imageRef.current, { scale: 1.08 });
      gsap.set(welcomeRef.current, { opacity: 0, scale: 0.8, rotate: -20 });
      gsap.set([headingLine1Ref.current, headingLine2Ref.current], { yPercent: 100 });
      gsap.set([quoteRef.current, descRef.current, buttonsRef.current], { opacity: 0, y: 25 });
      gsap.set(scrollIndicatorRef.current, { opacity: 0, y: 15 });

      // Entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });

      tl.to(imageRef.current, {
        scale: 1,
        duration: 2.2
      })
      .to(welcomeRef.current, {
        opacity: 1,
        scale: 1,
        rotate: -8,
        duration: 1.0,
        ease: 'back.out(1.7)'
      }, '-=1.6')
      .to([headingLine1Ref.current, headingLine2Ref.current], {
        yPercent: 0,
        duration: 1.2,
        stagger: 0.2
      }, '-=1.2')
      .to(quoteRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8
      }, '-=0.9')
      .to(descRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8
      }, '-=0.8')
      .to(buttonsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8
      }, '-=0.7')
      .to(scrollIndicatorRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8
      }, '-=0.6');

      // Scroll-based parallax and scale on desaturated background image
      gsap.to(imageRef.current, {
        yPercent: 15,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // Text moves upward at a different speed (parallax) and fades
      gsap.to(contentWrapperRef.current, {
        yPercent: -25,
        opacity: 0,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom 50%',
          scrub: true
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative bg-transparent overflow-hidden min-h-screen flex items-center justify-center pt-28 pb-16 z-0"
    >
      {/* Procedural Film Grain Overlay */}
      <div className="film-grain z-10" />

      {/* Full-Screen Desaturated High-Contrast Background Image */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-black">
        <img
          ref={imageRef}
          src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200&auto=format&fit=crop"
          alt="Sai Fitness Athlete Training"
          className="w-full h-full object-cover filter grayscale(100%) contrast-[1.35] brightness-[0.55]"
          loading="eager"
        />
        {/* Subtle Green Radial Light Highlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#22C55E]/10 rounded-full filter blur-[150px] mix-blend-screen pointer-events-none z-1" />
        
        {/* Linear Dark Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/75 z-1" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#050505]/40 to-[#050505] z-1" />
      </div>

      {/* Cinematic Red Smoke Video Background (Subtle Atmospheric Layer) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-1 bg-transparent">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] contrast-125"
          style={{ opacity: 0.18, mixBlendMode: 'screen' }}
        >
          <source src="/redsmoke.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Full-screen Centered Editorial Typography Layout */}
      <div ref={contentWrapperRef} className="max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center w-full relative z-20 pb-20 md:pb-24">
        <div className="relative mb-6">
          {/* Small elegant green handwritten script welcome */}
          <span 
            ref={welcomeRef}
            className="font-script text-[45px] md:text-[68px] text-[#22C55E] -rotate-[8deg] absolute top-[-38px] left-[-30px] md:left-[-60px] z-30 select-none block"
            style={{ textShadow: '0 0 15px rgba(34, 197, 94, 0.4)' }}
          >
            Welcome
          </span>
          
          {/* Huge white main heading (Train with intention) */}
          <h1 
            ref={headingRef}
            className="font-serif text-6xl md:text-[9.5rem] font-bold uppercase tracking-tight text-white leading-[0.9] select-none"
          >
            <span className="block overflow-hidden">
              <span ref={headingLine1Ref} className="inline-block">Train with</span>
            </span>
            <span className="block overflow-hidden">
              <span ref={headingLine2Ref} className="inline-block text-white">intention.</span>
            </span>
          </h1>
        </div>

        {/* Quotes Tagline */}
        <p 
          ref={quoteRef}
          className="font-serif text-xl md:text-2xl text-[#22C55E] italic mb-4 leading-relaxed font-semibold select-none"
        >
          “Stronger You, Better You.”
        </p>
        
        {/* Description Paragraph */}
        <p 
          ref={descRef}
          className="font-sans text-xs md:text-sm text-white/80 max-w-xl mx-auto mb-10 leading-relaxed font-medium select-none"
        >
          SAI FITNESS STUDIO offers unisex personal training, high-intensity CrossFit, kettlebell conditioning, and custom diet counseling in Otteri, Chennai.
        </p>
        
        {/* Action Button Group */}
        <div 
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
        >
          <button
            onClick={handleCTA}
            className="bg-[#22C55E] text-black font-sans text-xs font-bold uppercase tracking-[0.2em] px-10 py-4.5 rounded-full hover:scale-105 hover:bg-[#16A34A] transition-all duration-300 shadow-[0_0_25px_rgba(34,197,94,0.3)] cursor-pointer outline-none"
          >
            Join Sai Fitness
          </button>
          <button
            onClick={handleExploreMembership}
            className="border border-white/15 text-white hover:bg-white/10 font-sans text-xs font-bold uppercase tracking-[0.2em] px-8 py-4.5 rounded-full hover:scale-105 transition-all duration-300 cursor-pointer outline-none"
          >
            Explore Packages
          </button>
        </div>
      </div>

      {/* Minimal Scroll Chevron Indicator */}
      <div 
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer pointer-events-auto opacity-0 translate-y-4 hidden md:flex"
        onClick={handleExploreMembership}
      >
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-white/50 font-bold select-none">Scroll</span>
        <div className="relative animate-bounce">
          <span className="text-white text-lg font-light leading-none block">↓</span>
        </div>
      </div>
    </section>
  );
}
