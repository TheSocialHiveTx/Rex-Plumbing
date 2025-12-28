
import React, { useState, useEffect } from 'react';
import { BUSINESS_DATA, Icons } from './constants';

// --- COMPONENTS ---

const Header: React.FC = () => (
  <header className="bg-white border-b sticky top-0 z-40 shadow-sm">
    <div className="container mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 p-1.5 rounded-lg text-white">
          <Icons.Tool />
        </div>
        <span className="text-xl font-extrabold tracking-tight text-slate-900">
          REX <span className="text-blue-600">PLUMBING</span>
        </span>
      </div>
      <a 
        href={`tel:${BUSINESS_DATA.phone}`}
        className="hidden md:flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-full font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
      >
        <Icons.Phone />
        {BUSINESS_DATA.phone}
      </a>
      <a 
        href={`tel:${BUSINESS_DATA.phone}`}
        className="md:hidden p-2 text-blue-600"
      >
        <Icons.Phone />
      </a>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <section className="relative bg-slate-900 py-16 md:py-24 text-white overflow-hidden">
    <div className="absolute inset-0 opacity-20 pointer-events-none">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-[100px] -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500 rounded-full filter blur-[80px] -ml-32 -mb-32"></div>
    </div>
    
    <div className="container mx-auto px-4 relative z-10">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 border border-blue-500/30">
          <Icons.AlertTriangle />
          <span>24/7 Emergency Service Available</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
          Pasadena's Trusted <br/>
          <span className="text-blue-500 underline decoration-blue-500 underline-offset-8">Plumbing Experts</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl">
          Don't let a leak ruin your day. We provide fast, reliable, and professional plumbing solutions for Pasadena and surrounding areas.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href={`tel:${BUSINESS_DATA.phone}`}
            className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-xl font-black text-xl transition-all hover:scale-[1.02] shadow-xl shadow-blue-600/30"
          >
            <Icons.Phone />
            CALL NOW: {BUSINESS_DATA.phone}
          </a>
          <div className="flex items-center justify-center gap-2 bg-white/10 px-8 py-5 rounded-xl font-bold border border-white/20">
            {BUSINESS_DATA.offer}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TrustSignals: React.FC = () => (
  <section className="py-8 bg-white border-b">
    <div className="container mx-auto px-4">
      <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 text-slate-600">
        <div className="flex items-center gap-3">
          <div className="flex text-yellow-400">
            {[...Array(4)].map((_, i) => <Icons.Star key={i} />)}
            <Icons.Star />
          </div>
          <span className="font-bold">{BUSINESS_DATA.rating} Google Rating</span>
        </div>
        <div className="flex items-center gap-2">
          <Icons.Check />
          <span className="font-semibold uppercase tracking-wider text-sm">Local Pasadena Business</span>
        </div>
        <div className="flex items-center gap-2">
          <Icons.Check />
          <span className="font-semibold uppercase tracking-wider text-sm">Licensed & Insured</span>
        </div>
      </div>
    </div>
  </section>
);

const Services: React.FC = () => (
  <section id="services" className="py-20 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">Our Core Services</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">Expert solutions for every plumbing challenge, from minor repairs to major overhauls.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BUSINESS_DATA.services.map((service, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Icons.Tool />
            </div>
            <h3 className="text-xl font-bold mb-3">{service}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Professional {service.toLowerCase()} specialized for Pasadena homes and commercial properties. Quality guaranteed.
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WhyChooseUs: React.FC = () => (
  <section className="py-20 bg-slate-900 text-white">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
            Why Pasadena Chooses <br/>
            <span className="text-blue-500">Rex Plumbing</span>
          </h2>
          <div className="space-y-6">
            {[
              { title: "Rapid Emergency Response", desc: "Plumbing disasters don't wait. We offer 24/7 dispatch for urgent issues." },
              { title: "Fair & Honest Pricing", desc: "No hidden fees. We provide upfront estimates before any work begins." },
              { title: "Local Expertise", desc: "Deeply familiar with Pasadena's local infrastructure and plumbing codes." },
              { title: "Qualified Professionals", desc: "Every technician is background checked, trained, and licensed." }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="mt-1 flex-shrink-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <Icons.Check />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square bg-slate-800 rounded-3xl overflow-hidden shadow-2xl">
             <img src="https://picsum.photos/seed/plumbing/800/800" alt="Professional Plumber" className="object-cover w-full h-full opacity-60" />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-blue-600 p-8 rounded-2xl text-center max-w-xs shadow-2xl">
                  <div className="text-4xl font-black mb-2">100%</div>
                  <div className="font-bold text-sm tracking-widest uppercase">Satisfaction Guaranteed</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  
  const faqs = [
    { q: "Do you handle insurance claims for plumbing damage?", a: "While we are plumbers, we work closely with your insurance providers by providing detailed documentation and inspection reports to help expedite your home infrastructure claims." },
    { q: "What is included in your free inspection?", a: "Our free inspection covers a visual assessment of your visible pipes, fixtures, and immediate issues to provide an accurate repair estimate." },
    { q: "How fast can you arrive for an emergency call?", a: "For Pasadena residents, we aim for a response time of 60 minutes or less for critical emergencies." },
    { q: "Are you fully licensed and insured in Texas?", a: "Yes, we maintain all required state licenses and comprehensive insurance to protect your property during every service visit." },
    { q: "What areas beyond Pasadena do you service?", a: "We primarily focus on Pasadena, TX, but we also service neighboring communities within a 20-mile radius. Call to confirm your specific address!" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left font-bold hover:bg-slate-50 transition-colors"
              >
                <span>{faq.q}</span>
                <span className={`transform transition-transform ${openIdx === idx ? 'rotate-180' : ''}`}>
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 9l-7 7-7-7"/></svg>
                </span>
              </button>
              {openIdx === idx && (
                <div className="p-5 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection: React.FC = () => (
  <section id="contact" className="py-20 bg-blue-600 text-white text-center">
    <div className="container mx-auto px-4">
      <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to Fix Your Plumbing?</h2>
      <p className="text-xl mb-12 text-blue-100 max-w-2xl mx-auto">Click below to speak with an expert immediately. No automated queues, just local help.</p>
      <a 
        href={`tel:${BUSINESS_DATA.phone}`}
        className="inline-flex items-center gap-4 bg-white text-blue-600 px-12 py-6 rounded-2xl font-black text-2xl shadow-2xl hover:scale-105 transition-transform"
      >
        <Icons.Phone />
        CALL: {BUSINESS_DATA.phone}
      </a>
      <div className="mt-12 flex flex-col items-center gap-2 text-blue-200">
        <div className="flex items-center gap-2">
          <Icons.MapPin />
          <span>{BUSINESS_DATA.address}</span>
        </div>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-slate-950 text-slate-500 py-12">
    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2 grayscale opacity-50">
        <Icons.Tool />
        <span className="font-bold tracking-tight">REX PLUMBING</span>
      </div>
      <div className="text-sm">
        © {new Date().getFullYear()} Rex Plumbing Pasadena. All rights reserved.
      </div>
      <div className="flex gap-6 text-xs uppercase tracking-widest font-bold">
        <a href="#" className="hover:text-white transition-colors">Privacy</a>
        <a href="#" className="hover:text-white transition-colors">Terms</a>
      </div>
    </div>
  </footer>
);

const StickyMobileCTA: React.FC = () => (
  <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t flex gap-4 shadow-[0_-10px_20px_rgba(0,0,0,0.1)]">
    <a 
      href={`tel:${BUSINESS_DATA.phone}`}
      className="flex-1 flex items-center justify-center gap-3 bg-blue-600 text-white font-black py-4 rounded-xl shadow-lg active:scale-95 transition-transform"
    >
      <Icons.Phone />
      CALL NOW
    </a>
  </div>
);

// --- WAAS ENGINE CONSOLE COMPONENT ---

const WaasConsole: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-20 right-4 z-[100]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-slate-900 text-white p-3 rounded-full shadow-2xl border-2 border-blue-500 flex items-center gap-2 group"
      >
        <div className={`transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`}>
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20"/></svg>
        </div>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap px-0 group-hover:px-2 font-bold text-xs uppercase">WaaS Engine Report</span>
      </button>

      {isOpen && (
        <div className="absolute top-14 right-0 w-[90vw] md:w-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-y-auto p-8 scrollbar-hide">
          <div className="flex justify-between items-start mb-8 border-b pb-4">
            <div>
              <h2 className="text-2xl font-black text-slate-900">WaaS Engine Report</h2>
              <p className="text-slate-500 text-sm">System configuration for: {BUSINESS_DATA.name}</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-900">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>

          <div className="space-y-12">
            <section>
              <h3 className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-4">A) Project Summary</h3>
              <p className="text-slate-700 leading-relaxed italic">
                The objective is to establish a high-converting, mobile-first lead generation bridge for Rex Plumbing in Pasadena, TX. Target customers are local residents facing immediate plumbing crises or needing expert home infrastructure maintenance. The primary conversion success metric is tracked phone calls initiated via one-tap mobile triggers.
              </p>
            </section>

            <section>
              <h3 className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-4">B) Site Structure</h3>
              <ol className="text-sm text-slate-700 space-y-2 list-decimal ml-4">
                <li><strong>Hero:</strong> High-urgency value prop + Immediate CTA.</li>
                <li><strong>Trust:</strong> Validation signals (Google ratings, Local status).</li>
                <li><strong>Services:</strong> 6-grid overview of core capabilities.</li>
                <li><strong>Why Us:</strong> Value differentiation and local roots.</li>
                <li><strong>FAQ:</strong> Friction removal for common homeowner concerns.</li>
                <li><strong>Contact/Footer:</strong> Redundant phone CTA and NAP consistency.</li>
              </ol>
            </section>

            <section>
              <h3 className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-4">C) SEO Pack</h3>
              <div className="bg-slate-50 p-4 rounded-xl space-y-3 text-xs font-mono">
                <div><span className="text-slate-400">Title:</span> Rex Plumbing | Emergency Plumber Pasadena, TX | (281) 991-9777</div>
                <div><span className="text-slate-400">Meta:</span> Fast emergency plumbing repair in Pasadena, TX. From drain cleaning to leak repair, Rex Plumbing offers free inspections and 24/7 service. Call (281) 991-9777 now.</div>
                <div><span className="text-slate-400">Primary H1:</span> Pasadena's Trusted Plumbing Experts</div>
                <div><span className="text-slate-400">Keywords:</span> Plumber Pasadena TX, Emergency plumbing, drain cleaning Pasadena, leak repair 77503.</div>
              </div>
            </section>

            <section>
              <h3 className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-4">F) Visual & UI Notes</h3>
              <ul className="text-sm text-slate-700 space-y-2 list-disc ml-4">
                <li><strong>Sticky CTA:</strong> High-contrast blue bar on mobile viewport.</li>
                <li><strong>Typography:</strong> Inter (Sans-serif) for high legibility on small screens.</li>
                <li><strong>Spacing:</strong> Ample whitespace to prevent "fat-finger" click errors.</li>
                <li><strong>Accessibility:</strong> High contrast ratios (Blue-on-white, White-on-slate).</li>
              </ul>
            </section>

            <section>
              <h3 className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-4">G) Launch Checklist</h3>
              <div className="space-y-2">
                {['Verify NAP (Name, Address, Phone) consistency with GBP', 'Test "Call Now" triggers on iOS/Android devices', 'Check SEO Title/Meta Tags rendering', 'Validate Image alt-text for accessibility', 'Confirm 24/7 service language matches reality'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                    <div className="w-4 h-4 rounded border border-slate-300 flex-shrink-0"></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}

// --- MAIN APP ---

const App: React.FC = () => {
  useEffect(() => {
    // Basic scroll reveal implementation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      <WaasConsole />
      <Header />
      <main>
        <Hero />
        <TrustSignals />
        <div className="scroll-reveal">
          <Services />
        </div>
        <div className="scroll-reveal">
          <WhyChooseUs />
        </div>
        <div className="scroll-reveal">
          <FAQ />
        </div>
        <ContactSection />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
};

export default App;
