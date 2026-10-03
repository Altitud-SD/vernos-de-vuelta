import React, { useState } from 'react';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface PhotoGalleryProps {
  images: string[];
  title?: string;
  containerClassName?: string;
  titleClassName?: string;
  gridClassName?: string;
  imageCardClassName?: string;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  images = [],
  title = 'Nuestros Momentos',
  containerClassName = 'py-8 px-4 text-center max-w-md mx-auto',
  titleClassName = 'text-xs uppercase tracking-widest text-neutral-400 font-semibold mb-6 block',
  gridClassName = 'grid grid-cols-2 sm:grid-cols-3 gap-3',
  imageCardClassName = 'aspect-square rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/60 shadow-sm cursor-pointer group relative',
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!images || images.length === 0) return null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1);
  };

  return (
    <section className={containerClassName}>
      <div className="flex items-center justify-center gap-2 mb-4">
        <Camera className="w-4 h-4 text-neutral-400" />
        <span className={titleClassName}>{title}</span>
      </div>

      <div className={gridClassName}>
        {images.map((src, index) => (
          <div
            key={index}
            className={imageCardClassName}
            onClick={() => setSelectedIndex(index)}
          >
            <img
              src={src}
              alt={`Galería foto ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-5 right-5 p-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors z-50"
          >
            <X className="w-6 h-6" />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors z-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <div
            className="max-w-md max-h-[80vh] w-full h-full flex items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[selectedIndex]}
              alt={`Foto ${selectedIndex + 1}`}
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors z-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          <div className="absolute bottom-6 text-xs text-white/70 font-mono">
            {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  );
};

export default PhotoGallery;