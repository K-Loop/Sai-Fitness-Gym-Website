import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function AboutSection() {
  const containerRef = useRef(null);
  const imageWrapperRef = useRef(null);
  const imageRef = useRef(null);
  const textBlockRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image entrance reveal using clipPath mask
      gsap.fromTo(imageWrapperRef.current,
        { 
          clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
          opacity: 0,
          scale: 1.05
        },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          opacity: 1,
          scale: 1,
          duration: 1.6,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Text blocks entrance reveal from opposite side
      gsap.fromTo(textBlockRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Image parallax scrolling
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="bg-transparent py-24 md:py-36 border-t border-b border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Block - Image enters with parallax and clipPath reveal */}
          <div 
            ref={imageWrapperRef}
            className="lg:col-span-5 relative aspect-[4/3] md:aspect-[16/10] lg:aspect-[4/5] overflow-hidden border border-white/10 shadow-2xl z-10"
          >
            <img
              ref={imageRef}
              src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800&auto=format&fit=crop"
              alt="Sai Fitness Gym Training Philosophy"
              className="w-full h-[125%] object-cover -translate-y-[10%]"
              loading="lazy"
            />
            <div className="absolute inset-4 border border-white/5 pointer-events-none" />
          </div>

          {/* Right Block - Description & Heading reveals from side */}
          <div 
            ref={textBlockRef}
            className="lg:col-span-7 text-left lg:border-l lg:border-[#22C55E]/30 lg:pl-16 flex flex-col items-start"
          >
            <span className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#22C55E] font-bold mb-4 block">
              Our Philosophy
            </span>
            <h2 className="font-serif text-5xl md:text-7xl font-bold uppercase tracking-tight text-white leading-[1.0] mb-6">
              A better way <br />
              to <span className="italic font-light text-[#22C55E] lowercase">train</span>.
            </h2>
            <div className="w-16 h-[2px] bg-[#22C55E] mb-8" />
            
            <p className="font-serif text-xl md:text-2xl text-white italic mb-6 leading-relaxed font-light">
              "We believe fitness is not a temporary pursuit, but a lifetime of intention and discipline."
            </p>
            
            <div className="flex flex-col gap-5 font-sans text-sm md:text-base text-muted-text leading-relaxed">
              <p>
                Sai Fitness is designed for those who appreciate the difference between a commercial gym and a private training club. We limit our active member directory to maintain an environment of focus, space, and immediate equipment availability.
              </p>
              <p>
                From plate-loaded biomechanical lines to custom free-weight cages, every piece of machinery has been handpicked to provide optimal muscle tension and safety. Coupled with modern locker facilities and a dry cedar sauna, Sai Fitness is your sanctuary for strength and physical longevity.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
