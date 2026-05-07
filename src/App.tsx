import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "./store/useStore";
import { generateTarotPrediction } from "./services/geminiService";
import { TarotCard, Reading } from "./types";

// Pages
import LandingPage from "./components/pages/LandingPage";
import StartPage from "./components/pages/StartPage";
import ReadingPage from "./components/pages/ReadingPage";
import ResultPage from "./components/pages/ResultPage";
import HistoryPage from "./components/pages/HistoryPage";
import AdminPage from "./components/pages/AdminPage";

// Components
import { Button } from "./components/ui/button";
import { Settings, ShieldCheck, Sparkles } from "lucide-react";

type Page = "landing" | "start" | "reading" | "result" | "history" | "admin";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");
  const [nickname, setNickname] = useState("");
  const [birthday, setBirthday] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const { currentReading, setCurrentReading, addReading } = useStore();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleStart = () => setCurrentPage("start");
  const handleViewHistory = () => setCurrentPage("history");
  
  const handleProceedToReading = (name: string, bday?: string) => {
    setNickname(name);
    setBirthday(bday);
    setCurrentPage("reading");
  };

  const handleReadingComplete = async (selectedCards: TarotCard[]) => {
    setIsLoading(true);
    const prediction = await generateTarotPrediction(selectedCards, nickname);
    
    const newReading: Reading = {
      id: Date.now().toString(),
      nickname,
      birthday,
      cards: selectedCards,
      prediction,
      createdAt: new Date().toISOString(),
    };

    await addReading(newReading);
    setIsLoading(false);
    setCurrentPage("result");
  };

  const handleReset = () => {
    setCurrentReading(null);
    setCurrentPage("landing");
  };

  const handleSelectHistoryReading = (reading: Reading) => {
    setCurrentReading(reading);
    setCurrentPage("result");
  };

  return (
    <div className="min-h-screen text-foreground transition-colors duration-500 overflow-x-hidden">
      {/* Global Navigation - Minimal */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center glass border-b border-white/5 backdrop-blur-md bg-black/20">
        <div className="flex items-center gap-3 pointer-events-auto cursor-pointer" onClick={() => setCurrentPage("landing")}>
          <div className="w-10 h-10 bg-gradient-to-tr from-[#FF007A] to-[#D4AF37] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,0,122,0.4)]">
            <span className="text-white font-bold text-lg">LT</span>
          </div>
          <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent hidden sm:block">
            Love Tarot
          </span>
        </div>
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400 uppercase tracking-widest mr-8">
            <button 
              onClick={() => setCurrentPage("landing")}
              className={`hover:text-white transition-colors ${currentPage === 'landing' ? 'text-primary border-b-2 border-primary pb-1' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage("history")}
              className={`hover:text-white transition-colors ${currentPage === 'history' ? 'text-primary border-b-2 border-primary pb-1' : ''}`}
            >
              My Destiny
            </button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentPage("admin")}
            className="rounded-full bg-white/5 hover:bg-white/10 hover:text-primary transition-all"
          >
            <ShieldCheck className="w-5 h-5" />
          </Button>
        </div>
      </nav>

      {/* Interactive Glow Background */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle 800px at ${mousePos.x}px ${mousePos.y}px, rgba(255, 0, 122, 0.03), transparent 70%)`
        }}
      />

      <main className="relative z-10 pt-20">
        <AnimatePresence mode="wait">
          {currentPage === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LandingPage onStart={handleStart} onViewHistory={handleViewHistory} />
            </motion.div>
          )}

          {currentPage === "start" && (
            <motion.div
              key="start"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <StartPage onBack={() => setCurrentPage("landing")} onProceed={handleProceedToReading} />
            </motion.div>
          )}

          {currentPage === "reading" && (
            <motion.div
              key="reading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ReadingPage nickname={nickname} onComplete={handleReadingComplete} />
            </motion.div>
          )}

          {currentPage === "result" && currentReading && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ResultPage reading={currentReading} onReset={handleReset} />
            </motion.div>
          )}

          {currentPage === "history" && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <HistoryPage onBack={() => setCurrentPage("landing")} onSelectReading={handleSelectHistoryReading} />
            </motion.div>
          )}

          {currentPage === "admin" && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AdminPage onBack={() => setCurrentPage("landing")} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 border-2 border-primary/20 border-t-primary rounded-full"
              />
              <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-secondary animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold mt-8 text-glow">กำลังอัญเชิญคำทำนาย...</h2>
            <p className="text-muted-foreground mt-2 max-w-sm">
              ดวงดาวกำลังเรียงตัวเพื่อหาคำตอบที่แม่นยำที่สุดให้แก่คุณ
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="mt-20 py-12 px-6 border-t border-white/5 text-center text-xs text-muted-foreground">
        <p>© 2026 Love Tarot Modern Mystic Experience. All rights reserved.</p>
        <p className="mt-2 italic">ความรักคือการเดินทางที่แสนสวยงาม ขอให้คุณโชคดี</p>
      </footer>
    </div>
  );
}

