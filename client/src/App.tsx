import React from "react";
import { 
  Plus, MoreVertical, Search, Shield, Globe, Users, Cloud, Lock, Zap, 
  LayoutDashboard, Smartphone, Activity, Wifi, Settings, Bell, User, LogOut, Menu
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Switch, Route, Link, useLocation } from "wouter";

// --- Simple Layout Component ---
function AppLayout({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: Lock, label: "Kebijakan Akses", href: "/policies" },
    { icon: Smartphone, label: "Inventaris Perangkat", href: "/devices" },
    { icon: Activity, label: "Monitor Ancaman", href: "/threats" },
    { icon: Wifi, label: "Gateway Jaringan", href: "/gateway" },
    { icon: Settings, label: "Pengaturan", href: "/settings" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <Shield className="h-8 w-8 text-cyan-400" />
          <span className="font-bold text-xl tracking-tight">SENTINEL</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                location === item.href ? "bg-cyan-500/20 text-cyan-400" : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              )}>
                <item.icon className="h-5 w-5" />
                {item.label}
              </a>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur px-6 flex items-center justify-between sticky top-0 z-50">
          <div className="text-sm font-mono text-cyan-500">
            {location === '/' ? 'DASHBOARD' : location.substring(1).toUpperCase()}
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => toast({ title: "Notifikasi", description: "Tidak ada pesan baru." })}>
              <Bell className="h-5 w-5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 bg-slate-800">
                  <User className="h-4 w-4" />
                  <span>Admin</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-slate-900 border-slate-800">
                <DropdownMenuItem onClick={() => toast({ title: "Profil", description: "Membuka pengaturan profil..." })}>Profil</DropdownMenuItem>
                <DropdownMenuSeparator className="bg-slate-800" />
                <DropdownMenuItem className="text-red-400" onClick={() => toast({ title: "Keluar", description: "Mengakhiri sesi..." })}>
                  <LogOut className="h-4 w-4 mr-2" /> Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}

// --- Simplified Pages ---
function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">Dashboard Keamanan</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Ancaman Terblokir", val: "1,284", color: "text-red-400" },
          { label: "Perangkat Aktif", val: "42", color: "text-cyan-400" },
          { label: "Skor Keamanan", val: "98%", color: "text-emerald-400" }
        ].map(s => (
          <Card key={s.label} className="bg-slate-900 border-slate-800">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-400 uppercase tracking-wider">{s.label}</p>
              <p className={cn("text-3xl font-bold mt-2", s.color)}>{s.val}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PoliciesPage() {
  const { toast } = useToast();
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Kebijakan Akses</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold">
              <Plus className="h-4 w-4 mr-2" /> Tambah Kebijakan
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-800 text-slate-50">
            <DialogHeader><DialogTitle>Kebijakan Baru</DialogTitle></DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Nama Kebijakan</Label>
                <Input placeholder="Akses Engineering" className="bg-slate-800 border-slate-700" />
              </div>
              <Button onClick={() => toast({ title: "Berhasil", description: "Kebijakan telah disimpan." })} className="w-full bg-cyan-500 text-slate-950 font-bold">Simpan</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <Card className="bg-slate-900 border-slate-800">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-4 items-center">
              <div className="p-3 bg-cyan-500/10 rounded-lg"><Shield className="text-cyan-400" /></div>
              <div>
                <p className="font-bold">Akses Engineering Utama</p>
                <p className="text-sm text-slate-400">Izinkan akses ke repositori internal.</p>
              </div>
            </div>
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/20 uppercase text-[10px]">Aktif</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <Card className="bg-slate-900 border-slate-800 border-dashed">
        <CardContent className="p-12 text-center">
          <p className="text-slate-400">Modul {title} sedang dalam pengembangan.</p>
        </CardContent>
      </Card>
    </div>
  );
}

// --- Main App ---
export default function App() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/policies" component={PoliciesPage} />
        <Route path="/devices"><PlaceholderPage title="Inventaris Perangkat" /></Route>
        <Route path="/threats"><PlaceholderPage title="Monitor Ancaman" /></Route>
        <Route path="/gateway"><PlaceholderPage title="Gateway Jaringan" /></Route>
        <Route path="/settings"><PlaceholderPage title="Pengaturan" /></Route>
      </Switch>
    </AppLayout>
  );
}
