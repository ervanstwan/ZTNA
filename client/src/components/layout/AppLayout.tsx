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
  Search,
  Menu,
  User,
  LogOut,
  Wifi,
  AlertTriangle,
  Info,
  CheckCircle,
  Clock,
  ExternalLink,
  ShieldAlert,
  Key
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
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface SidebarProps {
  className?: string;
}

const notifications = [
  {
    id: 1,
    title: "Critical Threat Blocked",
    description: "Brute force attack from 103.45.2.11 blocked by Sentinel.",
    time: "2 mins ago",
    type: "critical",
    icon: AlertTriangle,
    color: "text-red-500"
  },
  {
    id: 2,
    title: "New Device Detected",
    description: "MacBook Pro M2 (Alice Chen) connected from new IP.",
    time: "15 mins ago",
    type: "info",
    icon: Info,
    color: "text-blue-500"
  },
  {
    id: 3,
    title: "Policy Update Success",
    description: "Engineering Access policy successfully propagated to 12 nodes.",
    time: "45 mins ago",
    type: "success",
    icon: CheckCircle,
    color: "text-emerald-500"
  },
  {
    id: 4,
    title: "System Update Available",
    description: "Sentinel Core v2.4.1-stable is ready for deployment.",
    time: "2 hours ago",
    type: "update",
    icon: Clock,
    color: "text-primary"
  }
];

const SidebarContent = () => {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: Lock, label: "Access Policies", href: "/policies" },
    { icon: Smartphone, label: "Device Inventory", href: "/devices" },
    { icon: Activity, label: "Threat Monitor", href: "/threats" },
    { icon: Wifi, label: "Network Gateway", href: "/gateway" },
    { icon: Settings, label: "System Config", href: "/settings" },
  ];

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground border-r border-border">
      <div className="p-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 shadow-[0_0_15px_-3px_hsl(var(--primary)/0.3)]">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg tracking-wide">SENTINEL</h1>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">Zero Trust Core</p>
        </div>
      </div>

      <div className="px-4 py-2">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search assets..." 
            className="pl-9 bg-sidebar-accent/50 border-sidebar-border focus:border-primary/50 text-xs font-mono"
          />
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <button 
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all duration-200 group cursor-pointer",
                  isActive 
                    ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_10px_-5px_hsl(var(--primary))]" 
                    : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent"
                )}
              >
                <item.icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                <span className={cn("font-medium", isActive ? "font-semibold" : "")}>{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_5px_hsl(var(--primary))]" />
                )}
              </button>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-sidebar-border">
        <div className="flex items-center gap-3 p-2 rounded-md bg-sidebar-accent/30 border border-sidebar-border/50">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-blue-600 flex items-center justify-center text-xs font-bold text-white ring-2 ring-background">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Admin User</p>
            <p className="text-xs text-muted-foreground truncate font-mono">admin@sentinel.sec</p>
          </div>
          <Settings className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-pointer" />
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground font-mono">
          <span>v2.4.0-stable</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-emerald-500">SYSTEM ONLINE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const [location] = useLocation();

  const handleAction = (action: string) => {
    toast({
      title: "Protocol Initialized",
      description: `${action} action has been logged in the audit trail.`,
      duration: 3000,
    });
  };

  return (
    <div className="min-h-screen bg-background flex overflow-hidden font-sans selection:bg-primary/20">
      {/* Scanline Effect */}
      <div className="scanline opacity-20" />
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen overflow-y-auto overflow-x-hidden relative z-10">
        {/* Top Header */}
        <header className="h-16 border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-40 px-6 flex items-center justify-between">
          <div className="flex items-center md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="mr-2 -ml-2">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64 border-r border-border bg-sidebar">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <Shield className="h-6 w-6 text-primary mr-2" />
            <span className="font-display font-bold">SENTINEL</span>
          </div>

          <div className="hidden md:flex items-center text-sm text-muted-foreground">
            <span className="text-primary font-mono">/root</span>
            <span className="mx-2 text-border">/</span>
            <span className="text-foreground">{location === '/' ? 'dashboard' : location.substring(1)}</span>
          </div>

          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm" 
              className="hidden sm:flex border-primary/20 text-primary hover:bg-primary/10 hover:text-primary font-mono text-xs uppercase tracking-wider"
              onClick={() => handleAction("Security Status Check")}
            >
              <Activity className="mr-2 h-3.5 w-3.5" />
              Threat Level: Low
            </Button>
            
            <div className="h-6 w-px bg-border mx-2" />
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative hover:bg-primary/5 text-muted-foreground hover:text-primary">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-background animate-pulse" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 bg-card border-border/50 p-0 overflow-hidden">
                <DropdownMenuLabel className="px-4 py-3 border-b border-border bg-muted/30 flex items-center justify-between">
                  <span>Notifications</span>
                  <Badge variant="outline" className="text-[10px] text-primary border-primary/20">4 New</Badge>
                </DropdownMenuLabel>
                <ScrollArea className="h-80">
                  <div className="flex flex-col">
                    {notifications.map((n) => (
                      <div 
                        key={n.id} 
                        className="p-4 border-b border-border/50 hover:bg-muted/30 transition-colors cursor-pointer group"
                        onClick={() => handleAction(`Viewing notification: ${n.title}`)}
                      >
                        <div className="flex gap-3">
                          <div className={cn("mt-1", n.color)}>
                            <n.icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1 space-y-1">
                            <p className="text-sm font-semibold leading-none group-hover:text-primary transition-colors">{n.title}</p>
                            <p className="text-xs text-muted-foreground leading-snug">{n.description}</p>
                            <p className="text-[10px] text-muted-foreground/60 font-mono flex items-center gap-1">
                              <Clock className="h-3 w-3" /> {n.time}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <div className="p-2 border-t border-border bg-muted/20">
                  <Button 
                    variant="ghost" 
                    className="w-full text-xs text-primary hover:text-primary hover:bg-primary/10"
                    onClick={() => handleAction("View All Activity")}
                  >
                    View All Activity
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/5">
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-card border-border/50 p-2">
                <DropdownMenuLabel className="font-display text-xs uppercase tracking-widest text-muted-foreground px-2 py-1.5">User Terminal</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem 
                  className="cursor-pointer gap-2 py-2.5 focus:bg-primary/10 focus:text-primary"
                  onClick={() => handleAction("Access Profile Settings")}
                >
                  <ShieldAlert className="h-4 w-4" />
                  <span>Security Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer gap-2 py-2.5 focus:bg-primary/10 focus:text-primary"
                  onClick={() => handleAction("Hardware Key Management")}
                >
                  <Key className="h-4 w-4" />
                  <span>Hardware Keys</span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer gap-2 py-2.5 focus:bg-primary/10 focus:text-primary"
                  onClick={() => handleAction("External Audit Export")}
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Export Logs</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem 
                  className="text-red-500 cursor-pointer gap-2 py-2.5 focus:bg-red-500/10 focus:text-red-500"
                  onClick={() => handleAction("System Logout Protocol")}
                >
                  <LogOut className="h-4 w-4" />
                  <span className="font-semibold">Terminate Session</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-6 md:p-8 space-y-6">
          {children}
        </div>
      </main>
    </div>
  );
}
