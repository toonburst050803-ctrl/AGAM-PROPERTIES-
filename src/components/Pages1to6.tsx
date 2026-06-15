import React from 'react';
import { motion } from 'motion/react';
import { Logo, SectionTitle } from './Shared';
import { Quote } from 'lucide-react';

export const CoverPage = () => (
  <div className="a4-page flex items-stretch">
    <div className="w-[45%] flex flex-col justify-between p-16 relative z-10 box-border text-white border-r border-gold-500/20 bg-[#050505]">
      <div className="flex flex-col flex-1 justify-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="print-animate mb-12"
        >
          <Logo className="h-64" />
        </motion.div>
        
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1.2, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="font-heading font-bold text-[84px] leading-none mb-8 tracking-[0.1em] uppercase px-1 print-animate"
          >
            Agam<span className="text-gold-500">.</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 1.5, delay: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex items-center gap-4 mb-6 print-animate"
          >
             <motion.div 
               initial={{ scaleX: 0 }} 
               animate={{ scaleX: 1 }} 
               transition={{ duration: 1, delay: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
               className="w-12 h-px bg-gold-500 origin-left"
             ></motion.div>
             <p className="text-[10px] tracking-[0.4em] font-light uppercase">Properties & Construction</p>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
            className="text-gray-400 font-serif italic text-lg max-w-sm text-balance print-animate"
          >
            "Building Trust. Creating Opportunities."
          </motion.p>
        </div>
      </div>
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 1, delay: 1 }}
        className="text-[10px] font-medium tracking-widest text-gray-500 uppercase print-animate mt-8"
      >
        Est. 2020
      </motion.div>
    </div>
    <motion.div 
      initial={{ opacity: 0, scale: 1.05 }} 
      animate={{ opacity: 1, scale: 1 }} 
      transition={{ duration: 1.5, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="w-[55%] relative flex bg-[#0A0A0A] print-animate"
    >
      <div className="absolute inset-0 border-y-[64px] border-r-[64px] border-[#050505] z-20 pointer-events-none"></div>
      <div className="absolute inset-0 bg-gold-500/10 mix-blend-overlay z-10" />
      <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80" alt="Cover Architecture" className="absolute inset-0 w-full h-full object-cover grayscale opacity-90" />
    </motion.div>
  </div>
);

export const AboutPage = () => (
  <div className="a4-page bg-[#050505] p-16 flex flex-col box-border">
    <div className="flex-1 flex gap-16 items-center">
      <div className="flex-1 pr-8">
        <SectionTitle title="About AGAM" subtitle="Who We Are" />
        <div className="text-gray-400 space-y-6 text-sm leading-loose font-light">
          <p>
            AGAM PROPERTIES & CONSTRUCTION was established on 21 October 2020 with a vision to provide trusted, transparent, and result-driven real estate solutions across Tamil Nadu.
          </p>
          <p>
            Under the leadership of Founder & Managing Director J. Uvaraj, the company has built a strong reputation in property sales, project marketing, construction support, and customer service.
          </p>
          <p>
            With a dedicated team of professionals, AGAM helps property owners, builders, promoters, investors, and home buyers achieve their real estate goals.
          </p>
        </div>
        <div className="mt-12 flex items-center gap-10 border-t border-gold-500/20 pt-8">
           <div className="flex flex-col">
              <span className="text-4xl font-serif italic text-white text-balance mb-1">15+</span>
              <span className="text-gold-500 font-medium uppercase tracking-[0.2em] text-[9px]">Dedicated Professionals</span>
           </div>
           <div className="w-px h-12 bg-gold-500/20"></div>
           <div className="flex flex-col">
              <span className="text-4xl font-serif italic text-white text-balance mb-1">TN</span>
              <span className="text-gold-500 font-medium uppercase tracking-[0.2em] text-[9px]">Operating Region</span>
           </div>
        </div>
      </div>
      <div className="flex-1 relative h-[600px] border border-gold-500/20 group overflow-hidden">
        <div className="absolute inset-0 bg-[#0A0A0A] z-0"></div>
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80" alt="About Skyline" className="w-full h-full object-cover grayscale opacity-70 group-hover:opacity-100 group-hover:scale-105 transition duration-1000 relative z-10" />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#050505] to-transparent p-8 z-20">
          <p className="font-serif italic text-2xl text-white mb-2">Est. 2020</p>
          <div className="w-8 h-px bg-gold-500 mb-3"></div>
          <p className="text-[9px] uppercase tracking-[0.2em] font-medium text-gold-500">Tamil Nadu</p>
        </div>
      </div>
    </div>
  </div>
);

export const FounderPage = () => (
  <div className="a4-page bg-[#050505] p-16 flex flex-col box-border">
     <SectionTitle title="Leadership" subtitle="Vision & Mission" />
     <div className="flex-1 flex gap-20 items-center">
        <div className="w-[40%] relative border border-gold-500/20 p-2 bg-[#0A0A0A]">
           <img 
             src="https://www.image2url.com/r2/default/images/1781503318177-8f77b468-601c-4b67-ae7b-250bc619528c.png" 
             alt="Founder Portrait" 
             className="w-full h-[500px] object-cover bg-[#050505]" 
           />
        </div>
        <div className="w-[60%] pl-8 flex flex-col justify-center">
           <h3 className="text-6xl font-serif italic text-white mb-4">J. Uvaraj</h3>
           <p className="tracking-[0.3em] uppercase text-[10px] text-gold-500 mb-12">Founder & Managing Director</p>
           
           <div className="relative border-l border-gold-500/50 pl-10 py-2 mb-16 block">
              <Quote className="absolute -left-3 -top-3 w-5 h-5 text-gold-500/30 rotate-180 bg-[#050505] py-1" />
              <p className="text-xl font-serif italic leading-relaxed text-gray-300 text-balance">
                "At AGAM Properties & Construction, our mission is to create long-term value through trust, transparency, and professional excellence. We believe every property transaction is an opportunity to build lasting relationships and contribute to our clients' success."
              </p>
           </div>
           
           <div className="flex items-center gap-4 opacity-50">
              <Logo className="h-16" />
           </div>
        </div>
     </div>
  </div>
);

export const JourneyPage = () => {
  const milestones = [
    { year: "2020", title: "Company Founded", desc: "Established with a vision for transparent real estate solutions." },
    { year: "2021", title: "Sales Expansion", desc: "Expanded the property sales network across new regions." },
    { year: "2022", title: "Layout Projects", desc: "Successfully completed multiple key layout projects." },
    { year: "2023", title: "Builder Marketing", desc: "Expanded services into comprehensive builder marketing." },
    { year: "2024", title: "Digital Strength", desc: "Strengthened digital marketing and lead generation services." },
    { year: "2025", title: "Statewide Reach", desc: "Proudly serving clients across the entirety of Tamil Nadu." }
  ];

  return (
    <div className="a4-page bg-[#0A0A0A] p-16 flex flex-col box-border">
      <SectionTitle title="Our Journey" subtitle="Timeline of Growth" />
      <div className="flex-1 flex items-center justify-center relative mt-8 w-full border border-gold-500/10 bg-[#050505] p-10">
        <div className="absolute top-1/2 left-10 right-10 h-px bg-gold-500/30 -translate-y-1/2"></div>
        
        <div className="flex justify-between w-full relative z-10">
           {milestones.map((m, i) => (
             <div key={i} className="flex flex-col items-center w-36 relative group">
                <div className={`flex flex-col items-center ${i % 2 === 0 ? 'mb-12' : 'mt-12 flex-col-reverse'}`}>
                   <div className={`p-5 bg-[#0A0A0A] border border-gold-500/20 text-center ${i % 2 === 0 ? 'mb-8' : 'mt-8'} transition duration-500 group-hover:border-gold-500/60`}>
                      <h4 className="font-heading font-medium text-white text-[10px] uppercase tracking-[0.2em] mb-3">{m.title}</h4>
                      <p className="text-[10px] text-gray-400 leading-relaxed font-light">{m.desc}</p>
                   </div>
                   
                   <div className="w-3 h-3 bg-[#050505] border border-gold-500 flex items-center justify-center z-10 relative group-hover:bg-gold-500 transition-colors"></div>
                   
                   <div className={`font-serif italic text-3xl text-white ${i % 2 === 0 ? 'mt-6' : 'mb-6'}`}>
                      {m.year}
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}

export const AchievementsPage = () => {
   const stats = [
      { value: "250+", label: "Resale Projects Completed" },
      { value: "30+", label: "Apartment Projects" },
      { value: "10+", label: "Layout Projects Completed" },
      { value: "10L+", label: "Sq.Ft Land Transacted", small: true },
      { value: "200+", label: "Builders & Promoters" },
      { value: "1000+", label: "Happy Clients Served" }
   ];
   return (
      <div className="a4-page bg-[#050505] p-16 flex flex-col box-border relative">
         <div className="absolute inset-0 opacity-10 flex">
            <div className="w-full h-full border-[20px] border-gold-500 m-8 w-[calc(100%-64px)] h-[calc(100%-64px)] pointer-events-none mix-blend-overlay"></div>
         </div>
         <div className="relative z-10 flex flex-col h-full">
            <SectionTitle title="Our Achievements" subtitle="Proven Track Record" />
            <div className="flex-1 grid grid-cols-3 gap-y-16 gap-x-8 mt-12 content-center pl-8">
               {stats.map((stat, i) => (
                  <div key={i} className="border-l border-gold-500/30 pl-8 flex flex-col justify-center transition duration-500 group">
                     <span className={`font-serif italic text-white mb-4 group-hover:text-gold-500 transition-colors ${stat.small ? 'text-5xl' : 'text-6xl'}`}>{stat.value}</span>
                     <div className="w-6 h-px bg-gold-500/50 mb-4 group-hover:w-10 transition-all"></div>
                     <span className="text-[10px] font-medium text-gray-400 uppercase tracking-[0.2em] leading-snug">{stat.label}</span>
                  </div>
               ))}
            </div>
            <div className="mt-16 border-t border-gold-500/20 pt-8 flex justify-between items-center">
               <p className="text-gray-400 font-light text-xs uppercase tracking-widest flex items-center gap-4">
                 <span className="w-2 h-2 bg-gold-500 block"></span> Strong Network Across Chennai & Tamil Nadu
               </p>
               <p className="font-serif italic text-gold-500 opacity-60">Agam Properties & Construction</p>
            </div>
         </div>
      </div>
   );
}

export const ServicesPage = () => {
   const services = [
      "Property Buying & Selling",
      "Residential Real Estate",
      "Commercial Real Estate",
      "Layout Project Marketing",
      "Apartment & Villa Promotion",
      "Digital Marketing Services",
      "Lead Generation Services",
      "Project Branding",
      "Construction Support"
   ];
   return (
      <div className="a4-page bg-[#050505] p-16 flex flex-col box-border">
         <SectionTitle title="Our Services" subtitle="Comprehensive Solutions" />
         <div className="flex-1 grid grid-cols-3 gap-px bg-gold-500/20 border border-gold-500/20 mt-4">
            {services.map((svc, i) => (
               <div key={i} className="group bg-[#0A0A0A] p-10 flex flex-col justify-between hover:bg-[#111] transition-all duration-500 relative">
                  <div className="w-8 h-8 flex items-center justify-center mb-8 border border-gold-500/30 group-hover:border-gold-500 transition-colors text-gold-500">
                     <span className="text-[10px] font-serif">0{i+1}</span>
                  </div>
                  <div>
                     <h4 className="text-[11px] font-heading font-medium uppercase tracking-[0.2em] text-white z-10 leading-relaxed mb-6">{svc}</h4>
                     <div className="flex items-center text-[9px] font-medium text-gold-500 uppercase tracking-[0.2em] gap-3">
                        Explore <div className="w-8 h-px bg-gold-500 inline-block group-hover:w-12 transition-all duration-500"></div>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>
   );
}
