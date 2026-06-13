import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { ArrowLeft, ArrowRight, MapPin, Clock, Users as UsersIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../utils/utils";
import ActionButton from "./ActionButton";

function calculateGap(width) {
  const minWidth = 1024;
  const maxWidth = 1456;
  const minGap = 60;
  const maxGap = 86;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth)
    return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export const CircularEvents = ({
  events,
  autoplay = true,
  onViewAll,
}) => {
  // State
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1200);

  const imageContainerRef = useRef(null);
  const autoplayIntervalRef = useRef(null);

  const eventsLength = useMemo(() => events.length, [events]);
  const activeEvent = useMemo(
    () => events[activeIndex],
    [activeIndex, events]
  );

  // Responsive gap calculation
  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Navigation handlers
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % eventsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [eventsLength]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + eventsLength) % eventsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [eventsLength]);

  // Autoplay
  useEffect(() => {
    if (autoplay) {
      autoplayIntervalRef.current = setInterval(() => {
        handleNext();
      }, 5000);
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, eventsLength, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, eventsLength, handleNext, handlePrev]);

  // Compute transforms for each image
  function getImageStyle(index) {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.4; // Reduced for Arrivio feel
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + eventsLength) % eventsLength === index;
    const isRight = (activeIndex + 1) % eventsLength === index;

    if (isActive) {
      return {
        zIndex: 10,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`,
        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
      };
    }
    if (isLeft) {
      return {
        zIndex: 5,
        opacity: 0.6,
        pointerEvents: "auto",
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.8) rotateY(25deg)`,
        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
      };
    }
    if (isRight) {
      return {
        zIndex: 5,
        opacity: 0.6,
        pointerEvents: "auto",
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.8) rotateY(-25deg)`,
        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
      transform: `scale(0.5)`,
      transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
    };
  }

  return (
    <div className="w-full pb-12 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Images Perspective Container */}
        <div className="relative w-full h-[300px] md:h-[420px]" style={{ perspective: '1200px' }} ref={imageContainerRef}>
          {events.map((event, index) => (
            <div
              key={event.id}
              className="absolute inset-0 flex items-center justify-start pointer-events-none"
              style={getImageStyle(index)}
            >
              <div className="relative w-[85%] h-full rounded-[40px] overflow-hidden border border-white/20 shadow-2xl">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent)] text-black text-[10px] font-black uppercase tracking-wider mb-2">
                    {event.category}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Content Section */}
        <div className="flex flex-col justify-center min-h-[360px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-[2px] bg-[var(--accent)]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--accent)]">
                  {activeEvent.month} {activeEvent.day}
                </span>
              </div>
              
              <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none mb-6">
                {activeEvent.title}
              </h3>

              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3 text-sm text-white/60 font-medium">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <MapPin size={14} className="text-[var(--accent)]" />
                  </div>
                  {activeEvent.location}
                </div>
                <div className="flex items-center gap-3 text-sm text-white/60 font-medium">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Clock size={14} className="text-[var(--accent)]" />
                  </div>
                  {activeEvent.time}
                </div>
                <div className="flex items-center gap-3 text-sm text-white/60 font-medium">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <UsersIcon size={14} className="text-[var(--accent)]" />
                  </div>
                  {activeEvent.attendees} neighbors attending
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-white hover:bg-[var(--accent)] hover:text-black hover:border-[var(--accent)] transition-all duration-300"
              aria-label="Previous event"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-white hover:bg-[var(--accent)] hover:text-black hover:border-[var(--accent)] transition-all duration-300"
              aria-label="Next event"
            >
              <ArrowRight size={20} />
            </button>
            
            <div className="ml-auto flex gap-1.5">
              {events.map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "h-1 rounded-full transition-all duration-500",
                    i === activeIndex ? "w-8 bg-[var(--accent)]" : "w-2 bg-white/10"
                  )}
                />
              ))}
            </div>
          </div>

          {/* View All Events Button - Using Arrivio's Signature ActionButton */}
          {onViewAll && (
            <div className="mt-10">
              <ActionButton onClick={onViewAll} style={{ minWidth: '10rem' }}>
                View All Events <ArrowRight size={16} />
              </ActionButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
