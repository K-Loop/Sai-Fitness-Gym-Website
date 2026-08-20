import React, { useState, useEffect, useRef } from 'react';
import { Check, Lock, Crown, Dumbbell, Sparkles, Phone } from 'lucide-react';
import { gsap } from 'gsap';

export default function MembershipPlans({
  isAuthenticated,
  userData,
  onOpenAuth,
  onSelectPlan
}) {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('gym'); // 'gym' | 'pt'

  const gymPlans = [
    {
      id: '1 Month Package',
      name: '1 MONTH',
      sub: 'PACKAGE',
      price: '1,500',
      duration: '1 Month',
      color: '#3B82F6',
      accentBg: 'from-blue-600/20 to-blue-900/10',
      borderColor: 'border-blue-500/40',
      glowColor: 'rgba(59, 130, 246, 0.25)',
      features: [
        'Complete Gym Floor Access',
        'Cardio & Strength Machines',
        'Locker Room Access',
        'General Fitness Guidance'
      ]
    },
    {
      id: '3 Month Package',
      name: '3 MONTH',
      sub: 'PACKAGE',
      price: '3,000',
      duration: '3 Months',
      popular: true,
      color: '#22C55E',
      accentBg: 'from-emerald-600/25 to-emerald-950/10',
      borderColor: 'border-[#22C55E]',
      glowColor: 'rgba(34, 197, 94, 0.35)',
      features: [
        'All 1 Month Benefits',
        'Free Workout Program Routine',
        'Diet & Nutrition Assessment',
        'Locker Room & Shower Access',
        'Quarterly Body Composition Tracking'
      ]
    },
    {
      id: '6 Month Package',
      name: '6 MONTH',
      sub: 'PACKAGE',
      price: '4,500',
      duration: '6 Months',
      color: '#F97316',
      accentBg: 'from-orange-600/20 to-orange-950/10',
      borderColor: 'border-orange-500/40',
      glowColor: 'rgba(249, 115, 22, 0.25)',
      features: [
        'All 3 Month Benefits',
        'Custom Diet & Calorie Plan',
        'Full Equipment & Free Weights Access',
        'Progress Assessments Every 60 Days',
        'Priority Locker Facility'
      ]
    },
    {
      id: '1 Year Package',
      name: '1 YEAR',
      sub: 'PACKAGE',
      price: '6,000',
      duration: '12 Months',
      color: '#EC4899',
      accentBg: 'from-pink-600/20 to-purple-950/10',
      borderColor: 'border-pink-500/40',
      glowColor: 'rgba(236, 72, 153, 0.25)',
      features: [
        'Maximum Value Gym Access (Best Rate)',
        'Full Body Assessment & Progress Log',
        'Personalized Diet Plan & Counseling',
        'All Strength, Free Weights & Kettlebell Access',
        '1 Free Guest Pass per Month'
      ]
    }
  ];

  const ptPlans = [
    {
      id: 'Personal Training 1 Month',
      name: '1 MONTH PT',
      sub: 'PACKAGE',
      price: '5,000',
      duration: '90 Days Terms',
      tag: 'UNISEX FOR BOYS & GIRLS',
      color: '#22C55E',
      borderColor: 'border-[#22C55E]',
      accentBg: 'from-emerald-600/25 to-emerald-950/15',
      features: [
        'Weight Training',
        'Kettlebell Training',
        'CrossFit & High Intensity',
        'Custom Diet Counseling',
        'Dedicated 1-on-1 Personal Trainer',
        'Commit. Focus. Transform.'
      ]
    },
    {
      id: 'Personal Training 3 Months',
      name: '3 MONTH PT',
      sub: 'PACKAGE',
      price: '15,000',
      duration: '90 Days Terms',
      tag: 'COMPLETE TRANSFORMATION',
      popular: true,
      color: '#FACC15',
      borderColor: 'border-[#FACC15]',
      accentBg: 'from-yellow-600/25 to-yellow-950/15',
      features: [
        'Complete 3-Month Body Transformation',
        'Advanced Weight & Kettlebell Conditioning',
        'CrossFit & Functional Athletic Mobility',
        'Weekly Diet Counseling & Macro Audits',
        'Senior Head Coach 1-on-1 Training',
        'Body Fat & Metric Progress Tracking'
      ]
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSelectPlan = (plan) => {
    if (!isAuthenticated) {
      onOpenAuth('login', 'membership');
    } else {
      onSelectPlan(plan.id, plan.price, plan.features);
    }
  };

  const currentTier = userData?.membership?.tier || 'None';

  return (
    <section 
      id="membership" 
      ref={containerRef}
      className="bg-transparent py-24 md:py-36 border-b border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#22C55E] font-bold mb-3 block">
            OFFICIAL SAI FITNESS STUDIO PACKAGES
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-white mb-3">
            STRONGER YOU, BETTER YOU.
          </h2>
          <p className="font-sans text-xs md:text-sm text-white/50 max-w-lg mx-auto leading-relaxed">
            Transparent, uncompromised gym memberships and personal training packages.
          </p>
          <div className="w-16 h-[2px] bg-[#22C55E] mx-auto mt-6" />

          {/* Category Toggle (Gym Packages vs Personal Training) */}
          <div className="inline-flex p-1.5 bg-[#111111] border border-white/10 rounded-xl mt-8">
            <button
              onClick={() => setActiveCategory('gym')}
              className={`px-6 py-2.5 rounded-lg font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === 'gym'
                  ? 'bg-[#22C55E] text-black shadow-lg'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              Gym Packages
            </button>
            <button
              onClick={() => setActiveCategory('pt')}
              className={`px-6 py-2.5 rounded-lg font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                activeCategory === 'pt'
                  ? 'bg-[#22C55E] text-black shadow-lg'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5" /> Personal Training
            </button>
          </div>
        </div>

        {/* GYM PACKAGES GRID */}
        {activeCategory === 'gym' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch max-w-6xl mx-auto pt-4">
            {gymPlans.map((plan) => {
              const isCurrent = currentTier.toLowerCase() === plan.id.toLowerCase();
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between p-7 rounded-2xl border transition-all duration-500 hover:-translate-y-2 select-none bg-gradient-to-b ${plan.accentBg} ${plan.borderColor} ${
                    plan.popular
                      ? 'shadow-[0_0_30px_rgba(34,197,94,0.2)] md:-translate-y-3 ring-1 ring-[#22C55E]'
                      : 'shadow-lg hover:shadow-xl'
                  }`}
                >
                  {/* Brochure Gold Crown */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-[#FACC15]">
                      <Crown className="w-5 h-5 fill-[#FACC15]" />
                      <span className="text-[10px] font-bold tracking-widest uppercase">PACKAGE</span>
                    </div>
                    {plan.popular && (
                      <span className="bg-[#22C55E] text-black font-sans text-[9px] tracking-[0.2em] font-extrabold uppercase px-2.5 py-1 rounded-md">
                        POPULAR
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-serif text-3xl font-black tracking-wide text-white mb-0">
                      {plan.name}
                    </h3>
                    <span className="font-sans text-xs text-white/50 font-bold uppercase tracking-widest block mb-4">
                      {plan.sub}
                    </span>
                    
                    {/* Price display */}
                    <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-white/10">
                      <span className="font-serif text-4xl md:text-5xl font-black text-white" style={{ textShadow: `0 0 20px ${plan.glowColor}` }}>
                        ₹{plan.price}
                      </span>
                      <span className="font-sans text-xs text-white/40 uppercase tracking-wider font-semibold">
                        / {plan.duration}
                      </span>
                    </div>

                    <ul className="flex flex-col gap-3.5 mb-8 text-left">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: plan.color }} />
                          <span className="font-sans text-xs text-white/80 leading-snug">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto">
                    <button
                      onClick={() => handleSelectPlan(plan)}
                      disabled={isCurrent}
                      className={`w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer outline-none ${
                        isCurrent
                          ? 'bg-white/10 text-white/40 cursor-not-allowed border border-white/10'
                          : plan.popular
                            ? 'bg-[#22C55E] text-black hover:bg-[#16A34A] shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:scale-[1.03]'
                            : 'bg-white/10 text-white hover:bg-white/20 border border-white/15 hover:scale-[1.03]'
                      }`}
                    >
                      {isCurrent ? (
                        <>
                          <Lock className="w-3.5 h-3.5" /> Current Plan
                        </>
                      ) : (
                        'Select Plan'
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* PERSONAL TRAINING GRID */}
        {activeCategory === 'pt' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto pt-4">
            {ptPlans.map((plan) => {
              const isCurrent = currentTier.toLowerCase() === plan.id.toLowerCase();
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between p-8 md:p-10 rounded-2xl border transition-all duration-500 hover:-translate-y-2 select-none bg-gradient-to-b ${plan.accentBg} ${plan.borderColor} ${
                    plan.popular
                      ? 'shadow-[0_0_30px_rgba(250,204,21,0.2)] ring-1 ring-[#FACC15]'
                      : 'shadow-lg hover:shadow-xl'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-[#22C55E]/20 text-[#22C55E] font-sans text-[10px] font-bold tracking-widest uppercase rounded-md">
                      {plan.tag}
                    </span>
                    <span className="text-xs font-bold text-white/50 uppercase tracking-widest">
                      {plan.duration}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-3xl md:text-4xl font-black tracking-wide text-white mb-1">
                      {plan.name}
                    </h3>
                    <span className="font-sans text-xs text-white/50 font-bold uppercase tracking-widest block mb-4">
                      {plan.sub}
                    </span>
                    
                    <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-white/10">
                      <span className="font-serif text-5xl font-black text-white">
                        ₹{plan.price}
                      </span>
                      <span className="font-sans text-xs text-white/40 uppercase tracking-wider font-semibold">
                        / 90 Days
                      </span>
                    </div>

                    <ul className="flex flex-col gap-3.5 mb-8 text-left">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#22C55E]" />
                          <span className="font-sans text-xs md:text-sm text-white/80 leading-snug">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto">
                    <button
                      onClick={() => handleSelectPlan(plan)}
                      disabled={isCurrent}
                      className={`w-full py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer outline-none ${
                        isCurrent
                          ? 'bg-white/10 text-white/40 cursor-not-allowed border border-white/10'
                          : 'bg-[#22C55E] text-black hover:bg-[#16A34A] shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:scale-[1.03]'
                      }`}
                    >
                      {isCurrent ? (
                        <>
                          <Lock className="w-3.5 h-3.5" /> Current Plan
                        </>
                      ) : (
                        'Enroll in Personal Training'
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Brochure Contact Banner */}
        <div className="mt-16 max-w-4xl mx-auto p-6 rounded-2xl bg-[#111111] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 flex items-center justify-center text-[#22C55E] shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold block">DIRECT BROCHURE CONTACT</span>
              <p className="text-base md:text-lg font-bold text-white font-mono">
                9940412124 / 7 066 066 966
              </p>
              <p className="text-xs text-white/50">2/140, Konnur High Road, Otteri, Chennai - 600010</p>
            </div>
          </div>
          <a
            href="tel:9940412124"
            className="px-6 py-3 bg-[#22C55E] hover:bg-[#16A34A] text-black font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-[0_0_15px_rgba(34,197,94,0.2)] shrink-0"
          >
            Call Gym Now
          </a>
        </div>

      </div>
    </section>
  );
}
