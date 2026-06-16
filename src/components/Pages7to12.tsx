import React, { useState } from 'react';
import { Logo, SectionTitle } from './Shared';
import { X } from 'lucide-react';

export const ShowcasePage = () => {
   const [selectedProject, setSelectedProject] = useState<{ title: string, img: string, modalImgs?: string[] } | null>(null);
   const projects = [
      { title: "Resale Projects", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80" },
      { title: "Apartment Projects", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80" },
      { title: "Land", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80" },
      { 
         title: "Construction", 
         img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80", 
         modalImgs: [
            "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFqEMHj8TE29DlA_eRQKzvOjFrhL33mx5coFPuEztiuJYJQhw_WThTqWzwkSvctiuLU_wSOj81VvNnxhnCjD4QHM5NZbWs75l_aahsCOBE25sEpsbKq5MUWQQAfqZIJqhUuLG0=s1360-w1360-h1020-rw",
            "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEDdOE3OyrLoIPcdV7_JFsuQ20DMgN2CFXVBJwdKitJHkoV91OM4rOH-ERetMMhKW0UiM3R53tghoj7kz29wGjfseg_Qoubg_nBfUFWbKnGBgyIisGlT0EyXLI1DPh8GsAZKeXI=s1360-w1360-h1020-rw",
            "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGzohGkfa14w0ZWu_VzdE9oCFasElu_EUXrh9WAiRGG8n6uCutCN9UxB0tW0n9VU5K6e1aJDDtGQTHwV12givznLes6hcb74wzGVRKC2XPZRdhx7WTLfABMJLXKvQc3d47WUO9dBw=s1360-w1360-h1020-rw",
            "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHqyYMiBq951-EtJPshRRbIdTJv1loN5znHSi1cUtczUv1rOBGcBCzSc2CuQBhH3syQ559PAyfpyI37JNswMciGQqQRKe_0RWCdRzwPxRSS_xwdiZ3OYj2R_F8nOVxvePgxpb-xdkhVnNQ=s1360-w1360-h1020-rw"
         ]
      }
   ];
   return (
      <div className="a4-page bg-[#050505] p-16 flex flex-col box-border">
         <SectionTitle title="Featured Projects" subtitle="Portfolio Highlights" />
         <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-6 mt-4 min-h-0 pb-4">
            {projects.map((proj, i) => (
               <div key={i} onClick={() => setSelectedProject(proj)} className="cursor-pointer relative group border border-gold-500/20 bg-[#0A0A0A] p-2 flex flex-col overflow-hidden min-h-0">
                  <div className="flex-1 overflow-hidden relative">
                     <img src={proj.img} alt={proj.title} className="w-full h-full object-cover grayscale opacity-80 transition duration-1000 ease-out group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0" />
                     <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80 pointer-events-none"></div>
                     <div className="p-4 flex flex-col bg-[#050505] absolute bottom-4 left-4 right-4 border border-gold-500/10 z-10 transition-colors group-hover:border-gold-500/50">
                        <div className="w-8 h-px bg-gold-500 mb-2"></div>
                        <h3 className="text-xs font-heading font-medium text-white tracking-[0.2em] uppercase">{proj.title}</h3>
                     </div>
                  </div>
               </div>
            ))}
         </div>

         {selectedProject && (
            <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-8 print:hidden">
               <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-8 right-8 text-white hover:text-gold-500 transition-colors"
               >
                  <X className="w-10 h-10" />
               </button>
               <div className="max-w-7xl w-full h-full flex flex-col justify-center pt-10 pb-10">
                  <div className="flex items-center gap-4 mb-8 shrink-0">
                     <div className="w-12 h-px bg-gold-500"></div>
                     <h2 className="text-3xl font-heading font-light tracking-[0.2em] text-white uppercase">{selectedProject.title}</h2>
                  </div>
                  <div className={`overflow-y-auto max-h-[75vh] pr-4 ${selectedProject.modalImgs ? '' : 'border border-gold-500/20 p-2 bg-[#0A0A0A]'}`}>
                     {selectedProject.modalImgs && selectedProject.modalImgs.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                           {selectedProject.modalImgs.map((img, idx) => (
                              <div key={idx} className="border border-gold-500/20 p-2 bg-[#0A0A0A]">
                                 <img src={img} alt={`${selectedProject.title} ${idx + 1}`} className="w-full h-auto object-cover grayscale-0" />
                              </div>
                           ))}
                        </div>
                     ) : (
                        <img src={selectedProject.img} alt={selectedProject.title} className="w-full h-[70vh] object-contain grayscale-0" />
                     )}
                  </div>
               </div>
            </div>
         )}
      </div>
   );
}

export const MarketingPage = () => {
   const solutions = ["Digital Campaign Management", "High-Quality Lead Generation", "Targeted Meta Ads", "Strategic Google Ads", "Project Promotions", "Sales Funnel Strategy", "Builder Branding"];
   return (
      <div className="a4-page bg-[#050505] flex box-border">
         <div className="w-[50%] p-16 pr-12 flex flex-col justify-center border-r border-gold-500/20">
            <SectionTitle title="Marketing Solutions" subtitle="Empowering Builders" />
            <p className="text-gray-400 mb-12 text-sm leading-relaxed font-light text-balance">
              We empower builders and promoters with data-driven marketing strategies to generate high-quality leads and create a commanding digital presence.
            </p>
            <div className="space-y-4 max-w-sm">
               {solutions.map((sol, i) => (
                  <div key={i} className="flex items-center gap-5 border-b border-gold-500/10 pb-4 group">
                     <div className="w-1.5 h-1.5 bg-gold-500/30 group-hover:bg-gold-500 transition-colors"></div>
                     <span className="font-heading font-medium text-[10px] tracking-[0.2em] text-gray-300 uppercase group-hover:text-white transition-colors">{sol}</span>
                  </div>
               ))}
            </div>
         </div>
         <div className="w-[50%] relative bg-[#0A0A0A] p-16 flex flex-col justify-end">
            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" alt="Digital Marketing Graphs" className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 mix-blend-screen" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent"></div>
            
            <div className="relative z-20 border border-gold-500/20 bg-[#050505]/95 backdrop-blur-3xl p-10 mt-auto">
               <div className="flex gap-8 items-center justify-between text-center">
                  <div className="flex-1 flex flex-col items-center">
                     <p className="text-gold-500 font-medium mb-4 uppercase tracking-[0.2em] text-[9px]">Campaign Reach</p>
                     <p className="text-5xl font-serif italic text-white">100K+</p>
                  </div>
                  <div className="w-px h-16 bg-gold-500/30"></div>
                  <div className="flex-1 flex flex-col items-center">
                     <p className="text-gold-500 font-medium mb-4 uppercase tracking-[0.2em] text-[9px]">Leads Generated</p>
                     <p className="text-5xl font-serif italic text-white">5000+</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}

export const ClientSuccessPage = () => {
   const testimonials = [
      { text: "AGAM Properties made the complex process of buying our family home completely stress-free. Their transparency and dedication are truly unmatched in the industry.", name: "Rajesh Kumar", role: "Property Buyer" },
      { text: "Partnering with AGAM for our layout marketing was the best decision. Their lead generation strategies resulted in a 100% project sell-out within record time.", name: "Balaji Promoters", role: "Builder Partner" },
      { text: "Professional, ethical, and extremely knowledgeable. Mr. Uvaraj and his team ensure that every transaction is a win-win for both buyers and sellers.", name: "Suresh Narayanan", role: "Investor" }
   ];
   return (
      <div className="a4-page bg-[#0A0A0A] p-16 flex flex-col box-border">
         <div className="mb-16 mt-8 flex flex-col items-center text-center">
            <h2 className="text-gold-500 font-medium tracking-[0.3em] uppercase text-[10px] mb-6">Testimonials</h2>
            <h1 className="font-serif italic text-5xl text-white">Client Success Stories</h1>
            <div className="w-16 h-px bg-gold-500 mt-8"></div>
         </div>
         
         <div className="flex-1 grid grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
               <div key={i} className="bg-[#050505] p-10 border border-gold-500/20 flex flex-col relative group hover:border-gold-500/50 transition-colors duration-500">
                  <div className="mb-8 text-gold-500 font-serif text-6xl leading-none opacity-30 group-hover:opacity-100 transition-opacity">"</div>
                  <p className="text-gray-400 font-serif italic text-base leading-loose flex-1 text-balance">"{t.text}"</p>
                  <div className="mt-12 pt-6 border-t border-gold-500/20">
                     <p className="font-heading font-medium text-xs text-white uppercase tracking-widest mb-2">{t.name}</p>
                     <p className="text-gold-500 font-medium uppercase text-[9px] tracking-[0.3em]">{t.role}</p>
                  </div>
               </div>
            ))}
         </div>
      </div>
   );
}

export const WhyUsPage = () => {
   const reasons = ["Trusted Real Estate Partner", "Professional Marketing Team", "Strong Buyer Network", "Transparent Process", "Dedicated Customer Support", "Proven Track Record", "End-to-End Real Estate Solutions"];
   return (
      <div className="a4-page bg-[#050505] flex box-border border-y border-gold-500/20">
         <div className="w-[50%] p-16 flex flex-col justify-center relative z-10 border-r border-gold-500/20">
            <SectionTitle title="Why AGAM?" subtitle="The Competitive Edge" />
            <div className="space-y-6 mt-12 max-w-sm">
               {reasons.map((r, i) => (
                  <div key={i} className="flex items-center gap-6 group">
                     <div className="w-12 h-px bg-gold-500/30 group-hover:w-16 group-hover:bg-gold-500 transition-all duration-300"></div>
                     <span className="text-[10px] font-heading font-medium uppercase tracking-[0.2em] text-gray-300 group-hover:text-white transition">{r}</span>
                  </div>
               ))}
            </div>
         </div>
         <div className="w-[50%] relative bg-[#0A0A0A] p-4 flex">
             <div className="w-full h-full border border-gold-500/20 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1200&q=80" alt="Architecture Abstract Structure" className="w-full h-full object-cover grayscale opacity-60" />
                <div className="absolute inset-0 bg-[#050505] mix-blend-color"></div>
             </div>
         </div>
      </div>
   );
}

export const VisionMissionPage = () => {
   return (
      <div className="a4-page bg-[#050505] flex flex-col box-border justify-center p-16">
         <div className="w-full flex gap-12 mt-12">
            <div className="flex-1 bg-[#0A0A0A] border border-gold-500/20 p-16 text-white flex flex-col justify-between group hover:border-gold-500/50 transition-colors duration-500">
               <div>
                  <p className="text-gold-500 font-medium tracking-[0.3em] uppercase text-[10px] mb-6">Forward Thinking</p>
                  <h2 className="text-5xl font-serif italic mb-10 text-white tracking-wide">Our Vision</h2>
                  <div className="w-12 h-px bg-gold-500 mb-10"></div>
                  <p className="text-[15px] leading-loose text-gray-400 font-light text-balance border-l border-gold-500/30 pl-8">
                    To become one of Tamil Nadu's most trusted and leading real estate organizations with branches across major cities and districts.
                  </p>
               </div>
            </div>
            
            <div className="flex-1 bg-[#0A0A0A] border border-gold-500/20 p-16 text-white flex flex-col justify-between group hover:border-gold-500/50 transition-colors duration-500">
               <div>
                  <p className="text-gold-500 font-medium tracking-[0.3em] uppercase text-[10px] mb-6">Core Purpose</p>
                  <h2 className="text-5xl font-serif italic mb-10 text-white tracking-wide">Our Mission</h2>
                  <div className="w-12 h-px bg-gold-500 mb-10"></div>
                  <p className="text-[15px] leading-loose text-gray-400 font-light text-balance border-l border-gold-500/30 pl-8">
                    To help property owners, builders, promoters, and buyers achieve their real estate goals through professional service, innovative marketing, and ethical business practices.
                  </p>
               </div>
            </div>
         </div>
      </div>
   );
}

export const ContactPage = () => {
   return (
      <div className="a4-page bg-[#050505] flex flex-col justify-between box-border">
         <div className="flex-1 flex w-full">
            <div className="w-[50%] p-16 flex flex-col justify-center border-r border-gold-500/20 bg-[#0A0A0A]">
               <Logo />
               <div className="mt-20">
                  <h2 className="text-gold-500 font-medium tracking-[0.3em] uppercase text-[10px] mb-6">Contact Us</h2>
                  <h1 className="font-serif italic text-5xl mb-12 text-white">Get in Touch</h1>
                  
                  <div className="space-y-12 pr-12">
                     <div className="flex flex-col gap-2 border-b border-white/5 pb-6 text-sm">
                        <p className="font-medium text-gold-500 uppercase tracking-[0.2em] text-[9px] mb-2">Corporate Office</p>
                        <p className="text-gray-300 font-light tracking-widest uppercase text-xs leading-relaxed">5/58, Pillayar Kovil Street,<br/>Medavakkam, Chennai 600100</p>
                     </div>
                     
                     <div className="flex flex-col gap-2 border-b border-white/5 pb-6 text-sm">
                        <p className="font-medium text-gold-500 uppercase tracking-[0.2em] text-[9px] mb-2">Direct Line</p>
                        <p className="text-lg font-serif italic text-white tracking-widest">+91 91501 58180</p>
                     </div>
                     
                     <div className="flex flex-col gap-2 border-b border-white/5 pb-6 text-sm">
                        <p className="font-medium text-gold-500 uppercase tracking-[0.2em] text-[9px] mb-2">Direct Connect</p>
                        <span className="text-gray-300 font-light tracking-widest uppercase text-[10px] truncate block">agampropertiesandconstruction@gmail.com</span>
                     </div>
                  </div>
               </div>
            </div>

            <div className="w-[50%] relative bg-[#050505] p-16 flex flex-col items-center justify-center border-b border-gold-500/20">
               <div className="absolute inset-0 opacity-20 pointer-events-none p-6">
                  <div className="w-full h-full border border-gold-500/30"></div>
               </div>
               
               <div className="relative z-10 flex flex-col items-center border border-gold-500/30 p-16 bg-[#0A0A0A]">
                  <div className="w-64 h-64 border flex items-center justify-center mb-10 relative p-6 bg-white outline outline-1 outline-offset-4 outline-gold-500/30">
                     <a href="https://aathamara-final-ugrm.vercel.app/" target="_blank" rel="noreferrer" className="w-full h-full flex flex-col items-center justify-center border-[3px] border-black border-dashed p-4 hover:border-gold-500 transition-colors cursor-pointer group">
                         <img src="https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=https%3A%2F%2Faathamara-final-ugrm.vercel.app%2F" alt="Agam QR Code" className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" />
                     </a>
                  </div>
                  <h2 className="font-serif italic text-4xl text-white mb-6">Let's Build</h2>
                  <p className="text-gray-500 font-medium text-[9px] uppercase tracking-[0.3em] flex items-center gap-4">
                    <span className="block w-6 h-px bg-gold-500"></span>
                    Connect with Agam
                    <span className="block w-6 h-px bg-gold-500"></span>
                  </p>
               </div>
            </div>
         </div>

         <footer className="h-24 bg-black flex items-center px-16 justify-between w-full shrink-0">
            <div className="flex items-center gap-12">
               <div className="flex gap-8 text-[10px] uppercase tracking-widest text-gray-500 font-medium">
                 <a href="https://www.facebook.com/agam.property.35" target="_blank" rel="noreferrer" className="hover:text-gold-500 cursor-pointer transition-colors block">Facebook</a>
                 <a href="https://www.instagram.com/agamproperty/" target="_blank" rel="noreferrer" className="hover:text-gold-500 cursor-pointer transition-colors block">Instagram</a>
                 <a href="https://www.youtube.com/@agamproperties0620" target="_blank" rel="noreferrer" className="hover:text-gold-500 cursor-pointer transition-colors block">Youtube</a>
               </div>
            </div>
            <div className="text-right">
               <p className="text-white font-serif italic text-2xl">J. Uvaraj</p>
               <p className="text-[#D4AF37] font-medium tracking-[0.2em] text-[9px] uppercase mt-2">Founder & Managing Director</p>
            </div>
         </footer>
      </div>
   );
}
