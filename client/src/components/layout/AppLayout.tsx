import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  Shield, 
  LayoutDashboard, 
  Lock, 
  Smartphone, 
  Activity, 
  Settings, 
  Bell, 
  User,
  LogOut,
  Wifi,
  AlertTriangle,
  Info,
  CheckCircle,
  Clock,
  Menu
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const notifications = [
  { id: 1, title: "Ancaman Terdeteksi", desc: "Serangan brute force diblokir.", time: "2 menit lalu", color: "text-red-500", icon: AlertTriangle },
  { id: 2, title: "Perangkat Baru", desc: "MacBook Pro M2 terhubung.", time: "15 menit lalu", color: "text-blue-500", icon: Info },
  { id: 3, title: "Update Kebijakan", desc: "Akses Engineering diperbarui.", time: "45 menit lalu", color: "text-emerald-500", icon: CheckCircle },
];

const SidebarContent = () => {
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
    <div className="flex flex-col h-full bg-sidebar border-r border-border">
      <div className="p-6 flex items-center gap-3">
        <Shield className="h-8 w-8 text-primary" />
        <span className="font-bold text-xl tracking-tight">SENTINEL</span>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <a className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
              location === item.href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent"
            )}>
              <item.icon className="h-5 w-5" />
              {item.label}
            </a>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const [location] = useLocation();

  const handleAction = (msg: string) => {
    toast({ title: "Berhasil", description: msg });
  };

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 border-r">
        <SidebarContent />
      </aside>
      <main className="flex-1 md:ml-64 flex flex-col">
        <header className="h-16 border-b bg-background/80 backdrop-blur-md sticky top-0 z-40 px-6 flex items-center justify-between">
          <div className="flex items-center md:hidden">
            <Sheet>
              <SheetTrigger asChild><Button variant="ghost" size="icon"><Menu /></Button></SheetTrigger>
              <SheetContent side="left" className="p-0 w-64"><SidebarContent /></SheetContent>
            </Sheet>
            <span className="font-bold ml-2 text-primary">SENTINEL</span>
          </div>
          <div className="text-sm text-muted-foreground hidden md:block uppercase tracking-widest font-mono">
            {location === '/' ? 'DASHBOARD' : location.substring(1).toUpperCase()}
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 p-0">
                <div className="p-4 border-b font-bold">Notifikasi</div>
                <ScrollArea className="h-64">
                  {notifications.map(n => (
                    <div key={n.id} className="p-4 border-b hover:bg-accent cursor-pointer" onClick={() => handleAction(n.title)}>
                      <div className="flex gap-3">
                        <n.icon className={cn("h-5 w-5", n.color)} />
                        <div>
                          <div className="text-sm font-bold">{n.title}</div>
                          <div className="text-xs text-muted-foreground">{n.desc}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </ScrollArea>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full bg-accent"><User className="h-5 w-5" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleAction("Buka Profil")}>Profil</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleAction("Buka Keamanan")}>Keamanan</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-500" onClick={() => handleAction("Keluar Sesi")}>
                  <LogOut className="mr-2 h-4 w-4" /> Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <div className="p-6 md:p-8">{children}</div>
      </main>
    </div>
  );
}
