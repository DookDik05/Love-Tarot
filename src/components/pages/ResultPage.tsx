import { motion } from "motion/react";
import { Reading } from "../../types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Share2, RefreshCw, Quote, Heart, Star, Moon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ResultPageProps {
  reading: Reading;
  onReset: () => void;
}

export default function ResultPage({ reading, onReset }: ResultPageProps) {
  const { cards, prediction, nickname } = reading;
  const primaryAura = cards[0].auraColor;

  return (
    <div className="min-h-screen py-12 px-6 max-w-4xl mx-auto space-y-12 relative">
      <div 
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${primaryAura} 0%, transparent 70%)`
        }}
      />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4 relative z-10"
      >
        <Badge variant="outline" className="text-secondary border-secondary/30 px-4 py-1 rounded-full uppercase tracking-[0.2em]">
          Love Reading Completed
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight text-glow">
          คำทำนายสำหรับคุณ {nickname}
        </h1>
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Heart className="w-4 h-4 text-primary fill-primary" />
          <span>คะแนนความสัมพันธ์: {prediction.score}%</span>
        </div>
      </motion.div>

      {/* Cards Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: "อดีต", icon: <Star className="w-4 h-4" /> },
          { label: "ปัจจุบัน", icon: <Heart className="w-4 h-4" /> },
          { label: "อนาคต", icon: <Moon className="w-4 h-4" /> },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2 }}
            className="group relative"
          >
            {/* Decorative Layered Backgrounds */}
            <div className="absolute -bottom-2 -left-2 w-full h-full bg-white/5 rounded-[24px] -z-10 rotate-[-2deg] border border-white/5 transition-transform group-hover:rotate-[-4deg]" />
            <div className="absolute -bottom-2 -right-2 w-full h-full bg-white/5 rounded-[24px] -z-20 rotate-[2deg] border border-white/5 transition-transform group-hover:rotate-[4deg]" />

            <Card className="glass-card border-white/10 rounded-[24px] overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,0,122,0.2)]">
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={cards[i].image}
                  alt={cards[i].name}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-1 mb-1">
                    <div className="p-1 rounded-full bg-black/40 text-secondary">{item.icon}</div>
                    <span className="text-[10px] uppercase tracking-widest text-secondary font-bold">{item.label}</span>
                  </div>
                  <h3 className="text-lg font-bold">{cards[i].name}</h3>
                </div>
              </div>
              <CardContent className="p-4 bg-card/40">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {i === 0 ? prediction.past : i === 1 ? prediction.present : prediction.future}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Detailed Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="space-y-8"
      >
        <div className="relative p-8 rounded-3xl glass-card text-center space-y-6">
          <Quote className="w-10 h-10 text-primary/30 absolute top-4 left-4" />
          <h2 className="text-2xl font-bold tracking-tight">สรุปความสัมพันธ์</h2>
          <div className="space-y-4 text-left max-w-2xl mx-auto">
            <div>
              <h4 className="font-bold text-primary mb-1">อดีต:</h4>
              <p className="text-muted-foreground">{prediction.past}</p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-1">ปัจจุบัน:</h4>
              <p className="text-muted-foreground">{prediction.present}</p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-1">อนาคต:</h4>
              <p className="text-muted-foreground">{prediction.future}</p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10">
            <p className="text-xl font-medium italic text-secondary">&ldquo; {prediction.quote} &rdquo;</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => window.print()}
            variant="outline"
            className="h-12 px-8 rounded-full border-primary/20 hover:bg-primary/5"
          >
            <Share2 className="mr-2 h-4 w-4" /> บันทึกรูปภาพ
          </Button>
          <Button
            onClick={onReset}
            className="h-12 px-8 rounded-full neon-glow"
          >
            <RefreshCw className="mr-2 h-4 w-4" /> ทำนายอีกครั้ง
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
