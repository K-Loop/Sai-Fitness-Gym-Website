import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Send, Dumbbell, Clock } from 'lucide-react';
import { gsap } from 'gsap';

export default function ContactSection() {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const infoRef = useRef(null);
  const formRef = useRef(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setShowSuccess(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1000);
  };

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

      gsap.fromTo(infoRef.current,
        { opacity: 0, x: -35 },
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

      gsap.fromTo(formRef.current,
        { opacity: 0, x: 35 },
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
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="contact" 
      ref={containerRef}
      className="bg-transparent py-24 md:py-36 overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-xl mx-auto mb-16 md:mb-24">
          <span className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#22C55E] font-bold mb-3 block">
            VISIT & CONNECT
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
            SAI FITNESS STUDIO
          </h2>
          <p className="font-sans text-xs md:text-sm text-white/50">
            Otteri, Chennai · Stronger You, Better You
          </p>
          <div className="w-16 h-[2px] bg-[#22C55E] mx-auto mt-6" />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-5xl mx-auto">
          {/* Details (Left) */}
          <div 
            ref={infoRef}
            className="lg:col-span-5 flex flex-col justify-between text-left"
          >
            <div>
              <h3 className="font-serif text-3xl font-bold text-white mb-4">
                Join our studio today.
              </h3>
              <p className="font-sans text-sm text-white/60 leading-relaxed mb-8">
                Reach out directly or visit our studio location for gym membership enrollment, personal training consultations, and body assessments.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3.5 border border-[#22C55E]/30 bg-[#22C55E]/10 rounded-xl text-[#22C55E] shrink-0">
                  <MapPin className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold block mb-1">Studio Address</span>
                  <p className="font-sans text-sm text-white font-semibold leading-relaxed">
                    2/140, Konnur High Road, Otteri, Chennai - 600010
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3.5 border border-[#22C55E]/30 bg-[#22C55E]/10 rounded-xl text-[#22C55E] shrink-0">
                  <Phone className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold block mb-1">Direct Call & WhatsApp</span>
                  <p className="font-sans text-sm text-white font-bold font-mono">
                    9940412124
                  </p>
                  <p className="font-sans text-sm text-white font-bold font-mono">
                    7 066 066 966
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3.5 border border-[#22C55E]/30 bg-[#22C55E]/10 rounded-xl text-[#22C55E] shrink-0">
                  <Clock className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold block mb-1">Operating Hours</span>
                  <p className="font-sans text-xs text-white/80">Mon - Sat: 5:30 AM – 10:00 PM</p>
                  <p className="font-sans text-xs text-white/80">Sunday: 6:00 AM – 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card (Right) */}
          <div 
            ref={formRef}
            className="lg:col-span-7 bg-[#111111]/90 backdrop-blur-md border border-white/10 p-8 md:p-10 rounded-2xl shadow-2xl text-left"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {showSuccess && (
                <div className="bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] p-4 rounded-xl font-sans text-xs uppercase tracking-wider font-bold animate-fade-in">
                  ✓ Request sent! Our team will call you shortly.
                </div>
              )}
              
              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs uppercase tracking-[0.15em] text-white/80 font-bold">
                  Your Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh Kumar"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#22C55E] outline-none font-sans text-sm text-white transition-all rounded-xl placeholder-white/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs uppercase tracking-[0.15em] text-white/80 font-bold">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98765 43210"
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#22C55E] outline-none font-sans text-sm text-white transition-all rounded-xl placeholder-white/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs uppercase tracking-[0.15em] text-white/80 font-bold">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    placeholder="e.g. user@gmail.com"
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#22C55E] outline-none font-sans text-sm text-white transition-all rounded-xl placeholder-white/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs uppercase tracking-[0.15em] text-white/80 font-bold">
                  Interested In
                </label>
                <textarea
                  rows="3"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Gym Membership, Personal Training, CrossFit..."
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#22C55E] outline-none font-sans text-sm text-white transition-all rounded-xl resize-none placeholder-white/20"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-4 bg-[#22C55E] hover:bg-[#16A34A] text-black uppercase font-bold text-xs tracking-widest rounded-xl flex items-center justify-center gap-2 cursor-pointer mt-2 transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.25)] hover:scale-[1.02] active:scale-95"
              >
                <Send className="w-4 h-4" />
                {isSending ? 'Sending Request...' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
