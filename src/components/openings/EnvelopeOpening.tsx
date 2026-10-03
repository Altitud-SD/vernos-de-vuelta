import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export interface EnvelopeOpeningProps {
  children: React.ReactNode;
  eventTitle?: string;
  sealText?: string;
  envelopeColor?: string; 
  flapColor?: string; 
  accentColor?: string; 
  onOpen?: () => void;
}

export const EnvelopeOpening: React.FC<EnvelopeOpeningProps> = ({
  children,
  eventTitle = 'Estás invitado',
  sealText = 'Abrir',
  envelopeColor = '#27272a',
  flapColor = '#18181b',
  accentColor = '#b91c1c', 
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
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 50 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className={isOpen ? 'pointer-events-auto' : 'pointer-events-none h-screen overflow-hidden'}
      >
        {children}
      </motion.div>

      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 1.05, y: -100 }}
              transition={{ duration: 0.5 }}
              className="relative max-w-sm w-full aspect-[4/3] rounded-2xl shadow-2xl overflow-hidden flex flex-col justify-end"
              style={{ backgroundColor: envelopeColor }}
            >
              <motion.div
                initial={{ rotateX: 0 }}
                exit={{ rotateX: 180 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                style={{
                  backgroundColor: flapColor,
                  transformOrigin: 'top center',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
                className="absolute top-0 left-0 right-0 h-1/2 z-20 shadow-md border-b border-white/10"
              />

              <div className="absolute top-4 left-6 right-6 bottom-4 bg-amber-50 rounded-lg p-4 shadow-inner text-center flex flex-col items-center justify-center z-10 border border-amber-200">
                <span className="text-[10px] uppercase tracking-widest text-amber-800/60 font-serif mb-1">
                  {eventTitle}
                </span>
                <p className="text-xs font-serif italic text-amber-900">
                  Una ocasión especial para celebrar juntos
                </p>
              </div>

              <div className="relative z-30 flex justify-center pb-8">
                <motion.button
                  type="button"
                  onClick={handleOpen}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ backgroundColor: accentColor }}
                  className="relative w-16 h-16 rounded-full shadow-2xl flex flex-col items-center justify-center text-white border-2 border-white/20 cursor-pointer"
                >
                  <Heart className="w-5 h-5 text-amber-100 fill-amber-100/20" />
                  <span className="text-[9px] font-serif uppercase tracking-widest font-bold mt-0.5 text-amber-100">
                    {sealText}
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-200 absolute -top-1 -right-1 animate-pulse" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EnvelopeOpening;