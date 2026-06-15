import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Printer, ExternalLink, X } from 'lucide-react';
import { CoverPage, AboutPage, FounderPage, JourneyPage, AchievementsPage, ServicesPage } from './components/Pages1to6';
import { ShowcasePage, MarketingPage, ClientSuccessPage, WhyUsPage, VisionMissionPage, ContactPage } from './components/Pages7to12';

function FadeInPage({ children, index }: { children: React.ReactNode, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: "100px" }}
      transition={{ duration: 1, delay: index === 0 ? 0 : 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="print-animate w-full flex justify-center"
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [showIframeWarning, setShowIframeWarning] = useState(false);

  useEffect(() => {
    // Automatically open the print dialog if opened in a new tab with the print query parameter
    if (window.location.search.includes('print=true')) {
      const doPrint = () => {
        setTimeout(() => {
          window.print();
          // optionally remove the query param so refresh doesn't print again
          window.history.replaceState({}, document.title, window.location.pathname);
        }, 1000);
      };

      if (document.readyState === 'complete') {
        doPrint();
      } else {
        window.addEventListener('load', doPrint);
        return () => window.removeEventListener('load', doPrint);
      }
    }
  }, []);

  const handlePrint = () => {
    // Native printing is often blocked inside cross-origin iframes.
    if (window.self !== window.top) {
      setShowIframeWarning(true);
    } else {
      window.print();
    }
  };

  const handleOpenAndPrint = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('print', 'true');
    window.open(url.toString(), '_blank');
    setShowIframeWarning(false);
  };

  return (
    <div className="bg-[#050505] min-h-screen">
      <div className="print-banner fixed top-0 w-full bg-[#050505] text-white py-4 px-8 flex justify-between items-center z-50 shadow-xl border-b border-gold-500/20">
        <div className="flex items-center gap-4">
           <img 
             src="https://www.image2url.com/r2/default/images/1781502573480-325d6552-4ffa-4877-b14a-13b5b133e93a.png" 
             alt="AGAM Logo" 
             className="h-16 w-auto object-contain" 
           />
           <span className="font-heading font-normal tracking-[0.3em] uppercase text-sm hidden md:inline">AGAM</span>
           <div className="w-px h-4 bg-gold-500/50 hidden md:block"></div>
           <span className="text-gray-400 text-[10px] uppercase tracking-[0.2em] hidden md:inline">Corporate Profile</span>
        </div>
        <button 
           onClick={handlePrint} 
           className="flex items-center gap-3 bg-[#0A0A0A] text-white border border-gold-500/30 px-6 py-2.5 font-medium uppercase tracking-[0.2em] text-[10px] hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-colors"
        >
          <Printer className="w-4 h-4" /> Export PDF
        </button>
      </div>

      {/* PDF Export Warning Modal for iFrame */}
      {showIframeWarning && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6 print:hidden">
          <div className="bg-[#0A0A0A] border border-gold-500/30 p-8 max-w-md w-full relative shadow-2xl">
            <button onClick={() => setShowIframeWarning(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
            <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mb-6 border border-gold-500/30">
               <ExternalLink className="w-5 h-5 text-gold-500" />
            </div>
            <h3 className="font-serif italic text-3xl text-white mb-4">Export to PDF</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 font-light">
              Because this application is currently running inside a preview window, the browser blocks the PDF export functionality.
              <br/><br/>
              Click below to open the application in a new tab securely and automatically start the PDF export.
            </p>
            <div className="flex flex-col gap-3">
              <button onClick={handleOpenAndPrint} className="w-full bg-gold-500 text-black font-semibold uppercase tracking-[0.2em] text-[10px] py-4 hover:bg-gold-400 transition-colors">
                 Open & Print in New Tab
              </button>
              <button onClick={() => setShowIframeWarning(false)} className="w-full bg-transparent border border-gold-500/30 text-white font-medium uppercase tracking-[0.2em] text-[10px] py-3 hover:bg-white/5 transition-colors">
                 Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="a4-wrapper">
         <FadeInPage index={0}><CoverPage /></FadeInPage>
         <FadeInPage index={1}><AboutPage /></FadeInPage>
         <FadeInPage index={2}><FounderPage /></FadeInPage>
         <FadeInPage index={3}><JourneyPage /></FadeInPage>
         <FadeInPage index={4}><AchievementsPage /></FadeInPage>
         <FadeInPage index={5}><ServicesPage /></FadeInPage>
         <FadeInPage index={6}><ShowcasePage /></FadeInPage>
         <FadeInPage index={7}><MarketingPage /></FadeInPage>
         <FadeInPage index={8}><ClientSuccessPage /></FadeInPage>
         <FadeInPage index={9}><WhyUsPage /></FadeInPage>
         <FadeInPage index={10}><VisionMissionPage /></FadeInPage>
         <FadeInPage index={11}><ContactPage /></FadeInPage>
      </div>
    </div>
  );
}
