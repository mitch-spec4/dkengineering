import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Play } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { EquipmentDetail } from "./productData";
import { mailtoLink, whatsappLink } from "@/config/site";

interface Props {
  item: EquipmentDetail;
  categoryIcon: React.ElementType;
  onBack: () => void;
}

type Slide = { kind: "image" | "video"; src: string; label: string };

// Shows the equipment photo, plus any extra photos (`gallery`) or a demo `video`
// added for it in productData.ts. Arrows and thumbnails appear only when there is more than one.
const EquipmentDetailView = ({ item, categoryIcon: Icon, onBack }: Props) => {
  const slides = useMemo<Slide[]>(() => {
    const list: Slide[] = [{ kind: "image", src: item.image, label: "Photo 1" }];
    item.gallery?.forEach((g, i) => list.push({ kind: "image", src: g, label: `Photo ${i + 2}` }));
    if (item.video) list.push({ kind: "video", src: item.video, label: "Video" });
    return list;
  }, [item]);

  const [idx, setIdx] = useState(0);
  const touchX = useRef<number | null>(null);
  const total = slides.length;
  const go = (n: number) => setIdx((n + total) % total);
  const current = slides[idx];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-primary text-xs uppercase tracking-[0.2em] mb-6 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Overview
      </button>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <div
            className="relative aspect-square overflow-hidden bg-muted select-none"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null || total < 2) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (dx > 40) go(idx - 1);
              else if (dx < -40) go(idx + 1);
              touchX.current = null;
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0"
              >
                {current.kind === "image" ? (
                  <img src={current.src} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <video src={current.src} controls preload="metadata" className="w-full h-full object-cover bg-black" />
                )}
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 border border-primary/20 pointer-events-none" />

            {total > 1 && (
              <>
                <span className="absolute top-2 right-2 bg-background/80 text-foreground text-[10px] uppercase tracking-[0.2em] px-2 py-1 pointer-events-none">
                  {idx + 1} / {total}
                </span>
                <button
                  onClick={() => go(idx - 1)}
                  aria-label="Previous photo"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-background/80 hover:bg-primary hover:text-primary-foreground border border-border flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => go(idx + 1)}
                  aria-label="Next photo"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-background/80 hover:bg-primary hover:text-primary-foreground border border-border flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {total > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {slides.map((s, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className={`relative shrink-0 w-16 h-16 overflow-hidden border transition-all ${
                    i === idx ? "border-primary" : "border-border opacity-60 hover:opacity-100"
                  }`}
                  aria-label={`Show ${s.label}`}
                >
                  {s.kind === "image" ? (
                    <img src={s.src} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <Play className="w-4 h-4 text-foreground" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <Icon className="w-6 h-6 text-primary" />
            <h4 className="font-heading text-2xl md:text-3xl text-foreground">{item.name}</h4>
          </div>
          <div className="african-border mb-6 w-24" />
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">{item.desc}</p>

          <div className="flex flex-wrap gap-3">
            <a
              href={mailtoLink(`Quote request: ${item.name}`, `Hi DK Engineering, I'd like a quote for ${item.name}.`)}
              className="inline-flex items-center gap-3 border border-primary text-primary px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              Request a Quote <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={whatsappLink(`Hi DK Engineering, I'd like a quote for ${item.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 text-xs uppercase tracking-[0.2em] hover:brightness-110 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EquipmentDetailView;
