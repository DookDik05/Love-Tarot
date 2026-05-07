import { motion } from "motion/react";
import { useStore } from "../../store/useStore";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, 
  Users, 
  TrendingUp, 
  Clock, 
  LayoutDashboard,
  Search,
  Filter
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";
import { th } from "date-fns/locale";

interface AdminPageProps {
  onBack: () => void;
}

export default function AdminPage({ onBack }: AdminPageProps) {
  const { history, stats, fetchHistory, fetchStats } = useStore();

  useEffect(() => {
    fetchHistory();
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen py-12 px-6 max-w-6xl mx-auto space-y-12">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft />
          </Button>
          <div className="flex items-center gap-2">
            <LayoutDashboard className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-white/10 glass rounded-full">
            Export Data
          </Button>
        </div>
      </div>

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card bg-primary/5 transition-all hover:bg-primary/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Total Predictions</CardTitle>
            <Users className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.totalUsers || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
          </CardContent>
        </Card>
        <Card className="glass-card bg-secondary/5 transition-all hover:bg-secondary/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Users Today</CardTitle>
            <TrendingUp className="w-4 h-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.usersToday || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">Peak: 20:00 - 22:00</p>
          </CardContent>
        </Card>
        <Card className="glass-card bg-white/5 transition-all hover:bg-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Most Popular Card</CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.frequentCards?.[0]?.name.split(' (')[0] || "N/A"}</div>
            <p className="text-xs text-muted-foreground mt-1">Appeared {stats?.frequentCards?.[0]?.count || 0} times</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="ค้นหารายชื่อหรือผลทำนาย..." className="pl-10 glass rounded-xl border-white/10" />
            </div>
            <Button variant="outline" size="icon" className="rounded-xl glass border-white/10">
              <Filter className="w-4 h-4" />
            </Button>
          </div>

          <Card className="glass-card border-white/10">
            <Table>
              <TableHeader>
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="w-[150px]">Nickname</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((reading) => (
                  <TableRow key={reading.id} className="border-white/5 hover:bg-white/5">
                    <TableCell className="font-medium">{reading.nickname}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {format(new Date(reading.createdAt), "HH:mm", { locale: th })}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px] uppercase border-primary/20 text-primary">
                        Reading {reading.prediction.score}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="text-xs hover:text-primary">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle className="text-lg">Popular Cards</CardTitle>
              <CardDescription>Most frequently picked cards</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {stats?.frequentCards?.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">#{i+1}</span>
                    <span>{item.name.split(' (')[0]}</span>
                  </div>
                  <Badge variant="secondary" className="glass border-none">
                    {item.count}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
