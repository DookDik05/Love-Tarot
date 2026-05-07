import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Sparkles } from "lucide-react";

interface StartPageProps {
  onBack: () => void;
  onProceed: (nickname: string, birthday?: string) => void;
}

export default function StartPage({ onBack, onProceed }: StartPageProps) {
  const [nickname, setNickname] = useState("");
  const [birthday, setBirthday] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) {
      setError("กรุณากรอกชื่อเล่นของคุณ");
      return;
    }
    onProceed(nickname, birthday);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md"
      >
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> ย้อนกลับ
        </Button>

        <Card className="glass-card border-white/10 rounded-[32px] overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
          <CardHeader className="text-center pt-10">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-2xl bg-gradient-to-tr from-primary/20 to-secondary/20 border border-primary/20 shadow-inner">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold tracking-tight mb-2">เข้าสู่โลกแห่งศาสตร์ลี้ลับ</CardTitle>
            <CardDescription className="text-gray-400 text-base">
              ระบุข้อมูลเพื่อเริ่มการเชื่อมต่อกับพลังงานประจำวันของคุณ
            </CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-10">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <Label htmlFor="nickname" className="text-xs font-bold uppercase tracking-widest text-gray-500">ชื่อเล่นที่น่ารักของคุณ</Label>
                <Input
                  id="nickname"
                  placeholder="เช่น มะม่วง, จอย"
                  value={nickname}
                  onChange={(e) => {
                    setNickname(e.target.value);
                    setError("");
                  }}
                  className={`h-14 bg-white/5 border-white/10 rounded-2xl focus:border-primary/50 transition-all text-lg px-6 ${error ? 'border-destructive/50 ring-1 ring-destructive' : ''}`}
                />
                {error && <p className="text-xs text-destructive mt-1 ml-2">{error}</p>}
              </div>

              <div className="space-y-3">
                <Label htmlFor="birthday" className="text-xs font-bold uppercase tracking-widest text-gray-500">วันเกิด (ไม่บังคับ)</Label>
                <Input
                  id="birthday"
                  type="date"
                  value={birthday}
                  onChange={(e) => setBirthday(e.target.value)}
                  className="h-14 bg-white/5 border-white/10 rounded-2xl focus:border-primary/50 transition-all px-6"
                  style={{ colorScheme: 'dark' }}
                />
              </div>

              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
                <Button
                  type="submit"
                  className="relative w-full h-14 rounded-2xl text-lg font-bold shadow-lg hover:shadow-primary/20 transition-all active:scale-95 bg-primary hover:bg-primary/90"
                >
                  เริ่มเปิดไพ่
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
