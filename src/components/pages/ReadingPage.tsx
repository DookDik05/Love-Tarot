import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TAROT_DECK } from "../../constants";
import { TarotCard } from "../../types";
import { Button } from "@/components/ui/button";
import { Sparkles, BrainCircuit } from "lucide-react";

interface ReadingPageProps {
  nickname: string;
  onComplete: (selectedCards: TarotCard[]) => void;
}

export default function ReadingPage({ nickname, onComplete }: ReadingPageProps) {
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [isShuffling, setIsShuffling] = useState(true);
  const [deck, setDeck] = useState<TarotCard[]>([]);

  useEffect(() => {
    // Shuffle the deck initially
    const shuffled = [...TAROT_DECK].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    
    const timer = setTimeout(() => setIsShuffling(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleCardClick = (index: number) => {
    if (selectedIndices.length >= 3 || selectedIndices.includes(index) || isShuffling) return;
    
    const newSelected = [...selectedIndices, index];
    setSelectedIndices(newSelected);

    if (newSelected.length === 3) {
      setTimeout(() => {
        onComplete(newSelected.map(i => deck[i]));
      }, 1000);
    }
  };

  const labels = ["อดีต", "ปัจจุบัน", "อนาคต"];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
      <div className="text-center mb-12 relative">
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full"
        />
        <h2 className="text-3xl font-bold mb-2">เลือกไพ่ 3 ใบ</h2>
        <p className="text-muted-foreground italic">
          ตั้งจิตให้นิ่งแล้วเลือกไพ่ที่ดึงดูดใจคุณคุณ {nickname}
        </p>
      </div>

      {/* Selected Cards Slots */}
      <div className="flex gap-4 mb-12 h-40">
        {labels.map((label, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className={`w-24 h-32 rounded-lg border-2 border-dashed flex items-center justify-center transition-colors ${selectedIndices[i] !== undefined ? 'border-primary bg-primary/5' : 'border-white/10'}`}>
              {selectedIndices[i] !== undefined ? (
                <motion.div
                  initial={{ scale: 0, rotateY: 180 }}
                  animate={{ scale: 1, rotateY: 0 }}
                  className="w-full h-full bg-primary/20 rounded-lg flex items-center justify-center"
                >
                  <Sparkles className="text-primary w-8 h-8" />
                </motion.div>
              ) : (
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground/50">{label}</div>
              )}
            </div>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>

      {/* Deck Grid */}
      <div className="relative w-full max-w-4xl mx-auto flex flex-wrap justify-center gap-2 sm:gap-4 p-4">
        {deck.map((_, i) => (
          <motion.div
            key={i}
            layout
            initial={false}
            animate={isShuffling ? {
              x: Math.random() * 40 - 20,
              y: Math.random() * 40 - 20,
              rotate: Math.random() * 360,
            } : {
              x: 0,
              y: 0,
              rotate: 0,
            }}
            transition={{ duration: 0.5 }}
            className={`
              relative w-16 h-24 sm:w-20 sm:h-32 rounded-lg cursor-pointer preserve-3d transition-transform hover:scale-110 active:scale-95
              ${selectedIndices.includes(i) ? 'opacity-0 scale-75 pointer-events-none' : 'opacity-100'}
              ${isShuffling ? 'pointer-events-none' : 'pointer-events-auto'}
            `}
            onClick={() => handleCardClick(i)}
          >
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-card to-background border border-primary/30 flex items-center justify-center overflow-hidden shadow-lg group">
              {/* Card Back Pattern */}
              <div className="absolute inset-2 border border-primary/20 rounded-md" />
              <div className="grid grid-cols-2 gap-1 opacity-20">
                {[...Array(4)].map((_, j) => <Sparkles key={j} className="w-3 h-3 text-primary" />)}
              </div>
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/20 transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>

      {isShuffling && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 flex items-center gap-2 text-primary"
        >
          <BrainCircuit className="animate-pulse" />
          <span>กำลังสับไพ่ด้วยพลังงานจักรวาล...</span>
        </motion.div>
      )}
    </div>
  );
}
