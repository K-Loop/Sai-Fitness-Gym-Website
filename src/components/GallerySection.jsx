import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function GallerySection() {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const imageWrappersRef = useRef([]);
  imageWrappersRef.current = [];
  const imageRefs = useRef([]);
  imageRefs.current = [];

  const [brokenImages, setBrokenImages] = useState({});

  const addToWrappers = (el) => {
    if (el && !imageWrappersRef.current.includes(el)) {
      imageWrappersRef.current.push(el);
    }
  };

  const addToImages = (el) => {
    if (el && !imageRefs.current.includes(el)) {
      imageRefs.current.push(el);
    }
  };

  const handleImageError = (idx) => {
    setBrokenImages(prev => ({ ...prev, [idx]: true }));
  };

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&auto=format&fit=crop&q=80',
      title: 'Strength Suite',
      subtitle: 'Hammer strength & dumbbell deck',
      gridClass: 'lg:col-span-6 lg:row-span-2 aspect-[4/5] lg:aspect-[4/5]'
    },
    {
      url: 'https://images.unsplash.com/photo-1571731979149-75be00afe751?w=800&auto=format&fit=crop&q=80',
      title: 'Cardio Loft',
      subtitle: 'High threshold conditioning zone',
      gridClass: 'lg:col-span-6 aspect-[16/9]'
    },
    {
      url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=80',
      title: 'Sauna & Bathhouse',
      subtitle: 'Recovery spa suite',
      gridClass: 'lg:col-span-6 aspect-[16/10]'
    },
    {
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80',
      title: 'Private Studio',
      subtitle: '1-on-1 functional movement rooms',
      gridClass: 'lg:col-span-12 aspect-[21/9] lg:aspect-[21/7]'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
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

      // Snappy and smooth reveal animations for each layout item
      imageWrappersRef.current.forEach((wrapper, idx) => {
        gsap.fromTo(wrapper, 
          { opacity: 0, y: 25, scale: 0.97 },
          { 
            opacity: 1, 
            y: 0, 
            scale: 1, 
            duration: 0.5, 
            delay: idx * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          }
        );
      });

      // Individual image speed-variable scroll-based parallax
      const parallaxSpeeds = [6, 14, 10, 8];
      imageRefs.current.forEach((img, idx) => {
        if (!img) return;
        const speed = parallaxSpeeds[idx] || 10;
        gsap.to(img, {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="gallery" 
      ref={containerRef}
      className="bg-transparent py-24 md:py-36 border-b border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-xl mx-auto mb-16 md:mb-24">
          <span className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#22C55E] font-bold block mb-3">
            01 / GALLERY
          </span>
          <h2 className="font-serif text-5xl md:text-[5.5rem] font-black uppercase tracking-tight text-white leading-[0.95] my-4 select-none">
            SAI FITNESS <span className="text-[#22C55E] lowercase italic font-light font-sans font-serif">gallery</span>
          </h2>
          <div className="w-16 h-[2px] bg-[#22C55E] mx-auto mt-6" />
        </div>

        {/* Asymmetric Magazine Masonry Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 auto-rows-max">
          {images.map((img, idx) => {
            const isBroken = brokenImages[idx];
            return (
              <div 
                key={idx} 
                ref={addToWrappers}
                className={`${img.gridClass} group relative overflow-hidden border border-white/5 shadow-premium transition-all duration-500 bg-[#050505] rounded-2xl`}
              >
                {isBroken ? (
                  /* Clean dark internal fallback if unsplash asset fails to load */
                  <div className="absolute inset-0 flex flex-col justify-center items-center p-8 bg-[#111111] border border-white/10 text-center select-none z-10">
                    <span className="font-sans text-[10px] tracking-[0.2em] text-[#22C55E] font-bold mb-2">0{idx + 1} / PATHWAY</span>
                    <span className="font-serif text-2xl font-bold text-white uppercase tracking-wider mb-2">{img.title}</span>
                    <span className="font-sans text-xs text-muted-text max-w-[200px] leading-relaxed">{img.subtitle}</span>
                  </div>
                ) : (
                  <img
                    ref={addToImages}
                    src={img.url}
                    alt={img.title}
                    onError={() => handleImageError(idx)}
                    className="w-full h-[120%] object-cover -translate-y-[10%] filter saturate-[0.6] contrast-[1.25] brightness-[0.75] transition-all duration-700 group-hover:scale-105 group-hover:saturate-100 group-hover:brightness-[0.8] select-none"
                    loading="lazy"
                  />
                )}
                
                {/* Luxury Gradient Overlay and Labels */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-left z-10 select-none">
                  <span className="font-serif text-white text-3xl font-extrabold block uppercase tracking-wide translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-[#22C55E] mr-2">0{idx + 1}</span>
                    {img.title}
                  </span>
                  
                  {/* Expanding Green Line */}
                  <div className="w-12 h-[2px] bg-[#22C55E] my-3 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                  
                  <span className="font-sans text-xs tracking-[0.15em] uppercase text-white/80 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {img.subtitle}
                  </span>
                </div>
                
                <div className="absolute inset-4 border border-white/10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
