import React, { useEffect, useRef } from 'react';
import { Award, Shield, Calendar, TrendingUp } from 'lucide-react';
import { gsap } from 'gsap';

export default function FeatureSection() {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);
  cardRefs.current = [];

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  const features = [
    {
      icon: Award,
      title: 'Expert Guidance',
      desc: 'Access specialized training frameworks and guidelines tailored to help you target safety, hypertrophy, and conditioning.'
    },
    {
      icon: Shield,
      title: 'Premium Equipment',
      desc: 'Train with premium plate-loaded machines, biomechanically correct setups, and select free-weight configurations.'
    },
    {
      icon: Calendar,
      title: 'Flexible Memberships',
      desc: 'Choose from simple, straightforward club access packages designed to integrate seamlessly into your lifestyle.'
    },
    {
      icon: TrendingUp,
      title: 'Results Driven',
      desc: 'Follow structured routines and progressive overloads focused on longevity and high performance.'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Staggered cards reveal in different directions
      cardRefs.current.forEach((card, index) => {
        let fromVars = { opacity: 0 };
        let toVars = { 
          opacity: 1, 
          x: 0, 
          y: 0, 
          duration: 1.2, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        };

        if (index === 0) {
          fromVars.y = 60;
        } else if (index === 1) {
          fromVars.y = -35;
        } else if (index === 2) {
          fromVars.y = 60;
        } else if (index === 3) {
          fromVars.x = 50;
        }

        gsap.fromTo(card, fromVars, toVars);
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e, cardEl) => {
    if (!cardEl) return;
    const rect = cardEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardEl.style.setProperty('--mouse-x', `${x}px`);
    cardEl.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section 
      id="features" 
      ref={containerRef}
      className="bg-transparent py-24 md:py-36 border-b border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-xl mx-auto mb-16 md:mb-24">
          <span className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#22C55E] font-bold mb-3 block">
            The Studio Standard
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
            Why Sai Fitness?
          </h2>
          <div className="w-16 h-[2px] bg-[#22C55E] mx-auto mt-6" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feat, index) => {
            const IconComponent = feat.icon;
            return (
              <div 
                key={index} 
                ref={addToRefs}
                onMouseMove={(e) => handleMouseMove(e, cardRefs.current[index])}
                className="spotlight-card border border-white/10 hover:border-[#22C55E]/40 rounded-2xl p-8 flex flex-col items-start text-left transition-all duration-500 hover:scale-[1.02] group select-none overflow-hidden bg-[#111111]/80"
              >
                {/* Visual Outline Number */}
                <span className="absolute top-4 right-6 font-serif text-5xl font-extrabold text-white/5 tracking-wider select-none">
                  0{index + 1}
                </span>

                <div className="w-12 h-12 rounded-xl border border-[#22C55E]/30 flex items-center justify-center text-[#22C55E] mb-8 bg-[#22C55E]/10 group-hover:bg-[#22C55E] group-hover:text-black transition-all duration-300">
                  <IconComponent className="w-5 h-5 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white mb-3">
                  {feat.title}
                </h3>
                <p className="font-sans text-sm text-muted-text leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
