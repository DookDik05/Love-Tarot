import { motion } from "motion/react";
import { useStore } from "../../store/useStore";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, History as HistoryIcon } from "lucide-react";
import { format } from "date-fns";
import { th } from "date-fns/locale";

interface HistoryPageProps {
  onBack: () => void;
  onSelectReading: (reading: any) => void;
}

export default function HistoryPage({ onBack, onSelectReading }: HistoryPageProps) {
  const { history, fetchHistory } = useStore();

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen py-12 px-6 max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-2 h-4 w-4" /> ย้อนกลับ
        </Button>
        <div className="flex items-center gap-2">
          <HistoryIcon className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight">ประวัติการดูดวง</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {history.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
            <p className="text-muted-foreground">ยังไม่มีประวัติการดูดวงของคุณ</p>
            <Button variant="link" onClick={onBack} className="text-primary mt-2">
              เริ่มดูดวงตอนนี้เลย
            </Button>
          </div>
        ) : (
          history.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card 
                className="glass-card cursor-pointer hover:bg-white/5 transition-colors"
                onClick={() => onSelectReading(item)}
              >
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">{item.nickname}</span>
                      <Badge variant="secondary" className="bg-primary/20 text-primary border-none">
                        Score: {item.prediction.score}%
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {format(new Date(item.createdAt), "d MMMM yyyy HH:mm", { locale: th })}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {item.cards.map((card, j) => (
                      <div key={j} className="w-8 h-12 rounded-sm bg-primary/20 border border-primary/30 flex items-center justify-center">
                        <span className="text-[6px] text-center px-0.5 line-clamp-1">{card.nameEn}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
