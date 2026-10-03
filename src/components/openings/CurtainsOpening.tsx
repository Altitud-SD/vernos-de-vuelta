import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MailOpen } from 'lucide-react';

export interface CurtainsOpeningProps {
  children: React.ReactNode;
  eventTitle?: string;
  sealText?: string; 
  curtainColor?: string; 
  accentColor?: string; 
  onOpen?: () => void;
}

export const CurtainsOpening: React.FC<CurtainsOpeningProps> = ({
  children,
  eventTitle = 'Estás invitado',
  sealText = 'Abrir Invitación',
  curtainColor = '#1e1e24',
  accentColor = '#d4af37',
  onOpen,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    if (onOpen) onOpen();
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.95 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={isOpen ? 'pointer-events-auto' : 'pointer-events-none h-screen overflow-hidden'}
      >
        {children}
      </motion.div>

      <AnimatePresence>
        {!isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
              style={{ backgroundColor: curtainColor }}
              className="absolute top-0 bottom-0 left-0 w-1/2 shadow-2xl z-10 flex items-center justify-end border-r border-white/10"
            >
              <div className="w-12 h-full bg-gradient-to-r from-transparent to-black/30" />
            </motion.div>

            <motion.div
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
              style={{ backgroundColor: curtainColor }}
              className="absolute top-0 bottom-0 right-0 w-1/2 shadow-2xl z-10 flex items-center justify-start border-l border-white/10"
            >
              <div className="w-12 h-full bg-gradient-to-l from-transparent to-black/30" />
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative z-20 flex flex-col items-center justify-center p-6 text-center"
            >
              <div className="space-y-3 mb-6">
                <span className="text-xs uppercase tracking-[0.3em] text-white/70 block">
                  {eventTitle}
                </span>
              </div>

              <button
                type="button"
                onClick={handleOpen}
                style={{ borderColor: accentColor }}
                className="group relative flex flex-col items-center justify-center p-6 bg-black/40 backdrop-blur-md rounded-full border-2 text-white transition-transform active:scale-95 hover:scale-105 shadow-2xl"
              >
                <div
                  style={{ backgroundColor: accentColor }}
                  className="w-14 h-14 rounded-full flex items-center justify-center text-black mb-2 shadow-lg group-hover:rotate-12 transition-transform"
                >
                  <MailOpen className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-widest font-semibold px-2">
                  {sealText}
                </span>
                <Sparkles className="w-4 h-4 text-amber-300 absolute -top-1 -right-1 animate-pulse" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CurtainsOpening;