import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, Sparkles } from 'lucide-react';

export interface DoubleDoorsOpeningProps {
  children: React.ReactNode;
  eventTitle?: string;
  sealText?: string;
  doorColor?: string;
  borderColor?: string;
  accentColor?: string;
  onOpen?: () => void;
}

export const DoubleDoorsOpening: React.FC<DoubleDoorsOpeningProps> = ({
  children,
  eventTitle = 'Bienvenidos',
  sealText = 'Abrir Puertas',
  doorColor = '#18181b', 
  borderColor = '#27272a',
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
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.96 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className={isOpen ? 'pointer-events-auto' : 'pointer-events-none h-screen overflow-hidden'}
      >
        {children}
      </motion.div>

      <AnimatePresence>
        {!isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden [perspective:1000px]">
            <motion.div
              initial={{ rotateY: 0 }}
              exit={{ rotateY: -105, x: '-10%' }}
              transition={{ duration: 1.3, ease: [0.7, 0, 0.2, 1] }}
              style={{
                backgroundColor: doorColor,
                borderColor: borderColor,
                transformOrigin: 'left center',
              }}
              className="absolute top-0 bottom-0 left-0 w-1/2 border-r-2 shadow-2xl z-10 flex items-center justify-end p-6 border-zinc-800"
            >
              <div
                style={{ borderColor: borderColor }}
                className="w-full h-[85%] border-2 rounded-2xl opacity-40 flex items-center justify-center"
              />
            </motion.div>

            <motion.div
              initial={{ rotateY: 0 }}
              exit={{ rotateY: 105, x: '10%' }}
              transition={{ duration: 1.3, ease: [0.7, 0, 0.2, 1] }}
              style={{
                backgroundColor: doorColor,
                borderColor: borderColor,
                transformOrigin: 'right center',
              }}
              className="absolute top-0 bottom-0 right-0 w-1/2 border-l-2 shadow-2xl z-10 flex items-center justify-start p-6 border-zinc-800"
            >
              <div
                style={{ borderColor: borderColor }}
                className="w-full h-[85%] border-2 rounded-2xl opacity-40 flex items-center justify-center"
              />
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative z-20 flex flex-col items-center justify-center p-4 text-center"
            >
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-400 mb-4 block">
                {eventTitle}
              </span>

              <button
                type="button"
                onClick={handleOpen}
                style={{ borderColor: accentColor }}
                className="group relative flex flex-col items-center justify-center p-6 bg-zinc-950/90 backdrop-blur-md rounded-full border-2 text-white shadow-[0_0_50px_rgba(0,0,0,0.8)] transition-transform active:scale-95 hover:scale-105"
              >
                <div
                  style={{ backgroundColor: accentColor }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-zinc-950 mb-2 shadow-md group-hover:rotate-45 transition-transform duration-300"
                >
                  <KeyRound className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-serif uppercase tracking-widest font-bold px-2">
                  {sealText}
                </span>
                <Sparkles className="w-4 h-4 text-amber-300 absolute -top-1 -right-1 animate-bounce" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DoubleDoorsOpening;