import React from "react";
import { 
  Plus, 
  MoreVertical, 
  Search, 
  Filter, 
  Shield, 
  Globe, 
  Users, 
  Cloud,
  Lock,
  Zap,
  CheckCircle2,
  X
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const policies = [
  { 
    id: 1, 
    name: "Engineering Access", 
    description: "Access to production DBs and internal git", 
    resources: ["AWS-Prod", "GitLab-Internal"], 
    users: "Engineering Group", 
    status: "active",
    type: "Network"
  },
  { 
    id: 2, 
    name: "HR Portal", 
    description: "General access for HR department tools", 
    resources: ["Workday", "Jira-HR"], 
    users: "HR Group", 
    status: "active",
    type: "Application"
  },
  { 
    id: 3, 
    name: "Vendor VPN", 
    description: "Restricted access for external contractors", 
    resources: ["Staging-Env", "Doc-Portal"], 
    users: "Contractors", 
    status: "inactive",
    type: "VPN"
  },
  { 
    id: 4, 
    name: "Exec Dashboard", 
    description: "High priority bandwidth for C-Suite", 
    resources: ["BI-Tools", "Finance-Reports"], 
    users: "Executives", 
    status: "active",
    type: "QoS"
  },
];

export default function Policies() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground text-glow">Access Policies</h1>
          <p className="text-muted-foreground mt-1">Manage zero-trust rules and resource allocation.</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_-3px_hsl(var(--primary)/0.5)]">
              <Plus className="h-4 w-4 mr-2" />
              Create Policy
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] glass-panel border-primary/20 bg-card/95">
            <DialogHeader>
              <DialogTitle className="text-2xl font-display text-primary flex items-center gap-2">
                <Lock className="h-5 w-5" />
                NEW ACCESS POLICY
              </DialogTitle>
              <DialogDescription className="text-muted-foreground font-mono text-xs uppercase">
                Initialize zero-trust protocol for network assets
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name" className="text-xs font-mono uppercase tracking-widest text-primary/70">Policy Name</Label>
                <Input id="name" placeholder="e.g. Finance Access Alpha" className="bg-background/50 border-primary/20 focus:border-primary" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="type" className="text-xs font-mono uppercase tracking-widest text-primary/70">Policy Type</Label>
                  <Select>
                    <SelectTrigger className="bg-background/50 border-primary/20">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-primary/20">
                      <SelectItem value="network">Network</SelectItem>
                      <SelectItem value="application">Application</SelectItem>
                      <SelectItem value="vpn">VPN</SelectItem>
                      <SelectItem value="qos">QoS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="group" className="text-xs font-mono uppercase tracking-widest text-primary/70">User Group</Label>
                  <Select>
                    <SelectTrigger className="bg-background/50 border-primary/20">
                      <SelectValue placeholder="Select group" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-primary/20">
                      <SelectItem value="eng">Engineering</SelectItem>
                      <SelectItem value="hr">HR Department</SelectItem>
                      <SelectItem value="exec">Executives</SelectItem>
                      <SelectItem value="vendor">External Vendors</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-3">
                <Label className="text-xs font-mono uppercase tracking-widest text-primary/70">Security Constraints</Label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center space-x-2 bg-background/30 p-2 rounded border border-white/5 hover:border-primary/30 transition-colors">
                    <Checkbox id="mfa" />
                    <label htmlFor="mfa" className="text-xs font-medium cursor-pointer">Require MFA</label>
                  </div>
                  <div className="flex items-center space-x-2 bg-background/30 p-2 rounded border border-white/5 hover:border-primary/30 transition-colors">
                    <Checkbox id="device" />
                    <label htmlFor="device" className="text-xs font-medium cursor-pointer">Device Check</label>
                  </div>
                  <div className="flex items-center space-x-2 bg-background/30 p-2 rounded border border-white/5 hover:border-primary/30 transition-colors">
                    <Checkbox id="location" />
                    <label htmlFor="location" className="text-xs font-medium cursor-pointer">Geo-Fencing</label>
                  </div>
                  <div className="flex items-center space-x-2 bg-background/30 p-2 rounded border border-white/5 hover:border-primary/30 transition-colors">
                    <Checkbox id="time" />
                    <label htmlFor="time" className="text-xs font-medium cursor-pointer">Time Windows</label>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button variant="outline" className="border-primary/20 hover:bg-primary/5">
                CANCEL
              </Button>
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <Zap className="h-4 w-4" />
                INITIALIZE PROTOCOL
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-card/30 p-4 rounded-lg border border-border/50 backdrop-blur-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search policies..." 
            className="pl-9 bg-background/50 border-border focus:border-primary/40" 
          />
        </div>
        <Button variant="outline" className="gap-2 hover:border-primary/40 hover:bg-primary/5 transition-all">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      <div className="grid gap-6">
        {policies.map((policy) => (
          <Card key={policy.id} className="glass-panel group transition-all duration-300 hover:border-primary/40 hover:translate-x-1">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                
                {/* Icon Box */}
                <div className="h-12 w-12 rounded-lg bg-secondary/50 flex items-center justify-center border border-border group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-300 shadow-inner">
                  {policy.type === 'Network' && <Shield className="h-6 w-6 text-primary group-hover:animate-pulse" />}
                  {policy.type === 'Application' && <Cloud className="h-6 w-6 text-blue-400 group-hover:animate-pulse" />}
                  {policy.type === 'VPN' && <Globe className="h-6 w-6 text-purple-400 group-hover:animate-pulse" />}
                  {policy.type === 'QoS' && <Users className="h-6 w-6 text-amber-400 group-hover:animate-pulse" />}
                </div>

                {/* Main Info */}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display font-semibold text-lg group-hover:text-primary transition-colors">{policy.name}</h3>
                    <Badge variant={policy.status === 'active' ? 'default' : 'secondary'} className={cn(
                      "uppercase text-[10px] tracking-widest",
                      policy.status === 'active' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-muted/50 text-muted-foreground border-border/50"
                    )}>
                      {policy.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{policy.description}</p>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-muted-foreground tracking-widest font-mono">Resources</span>
                    <div className="flex gap-1 flex-wrap mt-1">
                      {policy.resources.map(r => (
                        <span key={r} className="px-1.5 py-0.5 rounded-sm bg-background/50 text-[10px] font-mono border border-primary/10 text-primary/80">{r}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-muted-foreground tracking-widest font-mono">User Group</span>
                    <span className="font-medium mt-1 flex items-center gap-1.5">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {policy.users}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                   <Button variant="ghost" size="sm" className="h-8 text-[10px] font-mono tracking-tighter uppercase text-muted-foreground hover:text-primary hover:bg-primary/5">
                      Audit Logs
                   </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/10 hover:text-primary">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-card border-primary/20">
                      <DropdownMenuItem className="focus:bg-primary focus:text-primary-foreground cursor-pointer">Edit Policy</DropdownMenuItem>
                      <DropdownMenuItem className="focus:bg-primary focus:text-primary-foreground cursor-pointer">Duplicate</DropdownMenuItem>
                      <DropdownMenuContent className="p-0 border-none shadow-none" />
                      <DropdownMenuItem className="text-destructive focus:bg-destructive focus:text-destructive-foreground cursor-pointer">Deactivate</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";