import { motion } from "motion/react";
import { Sparkles, Heart, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LandingPageProps {
  onStart: () => void;
  onViewHistory: () => void;
}

export default function LandingPage({ onStart, onViewHistory }: LandingPageProps) {
  return (
    <div className="relative min-height-screen flex flex-col items-center justify-center p-6 text-center">
      {/* Background Particles Simulation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/20"
            style={{
              width: Math.random() * 4 + 2 + "px",
              height: Math.random() * 4 + 2 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 max-w-4xl"
      >
        <div className="flex flex-col items-center mb-10">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-bold tracking-widest uppercase mb-6 inline-block"
          >
            Modern Mystic Experience
          </motion.span>
          
          <h1 className="text-6xl sm:text-8xl font-bold leading-tight tracking-tight mb-6">
            เปิดไพ่แห่งโชคชะตา<br/>
            <span className="bg-gradient-to-r from-[#FF007A] via-[#D4AF37] to-[#FF007A] bg-clip-text text-transparent">ค้นหาคำตอบเรื่องความรัก</span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-xl mx-auto leading-relaxed mb-12">
            เจาะลึกความรู้สึกและอนาคตของหัวใจ ผ่านศาสตร์แห่งไพ่ทาโรต์ระดับพรีเมียม 
            สัมผัสประสบการณ์ที่แม่นยำและหรูหราที่สุด
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
            <Button
              size="lg"
              onClick={onStart}
              className="relative h-16 px-10 text-lg font-bold bg-background border border-white/10 rounded-2xl hover:bg-background/80 transition-all items-center gap-3"
            >
              เริ่มทำนายดวงชะตา <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
          <Button
            size="lg"
            variant="outline"
            onClick={onViewHistory}
            className="h-16 px-10 text-lg font-bold rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all"
          >
            ดูประวัติการทำนาย
          </Button>
        </div>

        <div className="mt-20 flex flex-col items-center gap-6">
          <div className="flex -space-x-4">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className={`w-12 h-12 rounded-full border-2 border-background flex items-center justify-center text-[10px] font-bold ${
                  i === 1 ? 'bg-primary/40' : i === 2 ? 'bg-secondary/40' : 'bg-accent/40'
                }`}
              />
            ))}
            <div className="w-12 h-12 rounded-full border-2 border-background bg-gray-800 flex items-center justify-center text-[10px] text-white font-bold">+2k</div>
          </div>
          <div className="text-sm text-gray-500">
            <span className="text-white font-bold">มากกว่า 2,400+</span> คนที่พบคำตอบในวันนี้
          </div>
        </div>
      </motion.div>

      {/* Floating Cards Animation */}
      <div className="mt-24 grid grid-cols-2 sm:grid-cols-3 gap-6 opacity-40">
        {[1, 2, 3].map((_, i) => (
          <motion.div
            key={i}
            className="w-32 h-48 rounded-xl glass-card"
            animate={{
              y: [0, -20, 0],
              rotate: [i * 5, i * 5 + 2, i * 5 - 2, i * 5],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}
