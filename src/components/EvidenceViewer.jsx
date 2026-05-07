import { useState } from 'react';
import { motion } from 'framer-motion';
import SlickSlider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ALL_EVIDENCES } from '../store/useEvidenceStore';

const Slider = SlickSlider.default || SlickSlider;

export default function EvidenceViewer({ personId, onClose }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const evidences = personId ? ALL_EVIDENCES[personId] || [] : [];

  const handleBackdropClick = e => {
    if (e.target.id === 'evidence-viewer-backdrop') {
      onClose?.();
    }
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    beforeChange: (current, next) => setCurrentSlide(next),
  };

  return (
    <div
      id="evidence-viewer-backdrop"
      className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center"
      onClick={handleBackdropClick}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="h-full w-[80%] max-w-[80%] flex flex-col mx-auto"
      >
        <div className="flex-1 overflow-hidden relative bg-black flex">
          {evidences.length > 0 ? (
            <div className="w-full h-full">
              <Slider {...sliderSettings}>
                {evidences.map(evidence => (
                  <div key={evidence.id} className="outline-none">
                    <div className="w-full h-screen flex items-center justify-center">
                      {evidence.type === 'image' && evidence.imageUrl && (
                        <img
                          src={evidence.imageUrl}
                          alt={evidence.name}
                          className="w-full object-contain mx-auto"
                        />
                      )}
                      {evidence.type === 'text' && (
                        <div
                          className="p-12 max-w-4xl max-h-full overflow-y-auto mx-auto"
                          style={{
                            ...(evidence.backgroundUrl && {
                              backgroundImage: `url(${evidence.backgroundUrl})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                            }),
                            ...(!evidence.backgroundUrl && { backgroundColor: '#f3f4f6' }),
                          }}
                        >
                          <div
                            className={`text-md whitespace-pre-line ${evidence.font || 'font-newspaper'}`}
                          >
                            {evidence.text}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </Slider>
              {/* Evidence Info */}
              {evidences[currentSlide]?.name && (
                <div className="absolute top-4 right-20 -translate-x-1/2 z-20 text-red-500 font-newspaper rounded-full text-sm font-mono px-4 py-2 flex gap-2 items-center">
                  {evidences[currentSlide].name}
                </div>
              )}
            </div>
          ) : (
            <div className="w-full h-full font-mono flex items-center justify-center text-white">
              404
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
