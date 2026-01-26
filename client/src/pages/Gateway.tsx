import React from "react";
import { 
  Wifi, 
  Globe, 
  Lock, 
  Server, 
  Cpu,
  ArrowRight,
  ShieldCheck,
  Network
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const gateways = [
  { id: 1, name: "US-East-Primary", location: "Virginia, USA", load: 45, status: "Healthy", type: "Cloud" },
  { id: 2, name: "EU-West-Edge", location: "Dublin, Ireland", load: 28, status: "Healthy", type: "Edge" },
  { id: 3, name: "APAC-South-Gate", location: "Singapore", load: 78, status: "High Load", type: "Cloud" },
];

export default function Gateway() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Network Gateway</h1>
          <p className="text-muted-foreground mt-1">Management of edge nodes and cloud connectors.</p>
        </div>
        <Button className="bg-primary text-primary-foreground">Deploy New Gateway</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {gateways.map((gw) => (
          <Card key={gw.id} className="glass-panel group hover:border-primary/50 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="h-10 w-10 rounded bg-primary/10 flex items-center justify-center mb-2">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <Badge variant={gw.status === 'Healthy' ? 'outline' : 'destructive'} className="text-[10px]">
                  {gw.status}
                </Badge>
              </div>
              <CardTitle className="text-lg">{gw.name}</CardTitle>
              <CardDescription className="font-mono text-xs">{gw.location}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Traffic Load</span>
                  <span className="font-mono">{gw.load}%</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full transition-all duration-1000",
                      gw.load > 70 ? "bg-warning" : "bg-primary"
                    )} 
                    style={{ width: `${gw.load}%` }} 
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-2 border-t border-border/50">
                  <span className="flex items-center gap-1"><Cpu className="h-3 w-3" /> {gw.type}</span>
                  <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-emerald-500" /> ZTNA Active</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-panel">
        <CardHeader>
          <CardTitle>Topology Visualizer</CardTitle>
          <CardDescription>Current routing paths between users and internal assets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 rounded-xl bg-muted/20 border border-dashed border-border flex items-center justify-center p-8">
            <div className="flex items-center gap-12">
              <div className="flex flex-col items-center gap-2">
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center border border-border shadow-lg">
                  <Network className="h-6 w-6 text-muted-foreground" />
                </div>
                <span className="text-[10px] font-mono">End-Users</span>
              </div>
              <div className="flex-1 flex flex-col items-center gap-1 min-w-[100px]">
                <div className="h-px w-full bg-primary/30 relative">
                  <div className="absolute top-1/2 left-0 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-primary animate-[move_2s_linear_infinite]" />
                </div>
                <span className="text-[9px] text-primary uppercase font-bold tracking-tighter">Encrypted Tunnel</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="h-16 w-16 rounded bg-primary/20 flex items-center justify-center border border-primary/40 shadow-[0_0_20px_rgba(0,255,255,0.1)]">
                  <Lock className="h-8 w-8 text-primary" />
                </div>
                <span className="text-[10px] font-mono text-primary font-bold">Sentinel Gateway</span>
              </div>
              <div className="flex-1 flex flex-col items-center gap-1 min-w-[100px]">
                <div className="h-px w-full bg-blue-500/30 relative">
                   <div className="absolute top-1/2 left-0 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-blue-500 animate-[move_3s_linear_infinite]" />
                </div>
                <span className="text-[9px] text-blue-400 uppercase font-bold tracking-tighter">Local Routing</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center border border-border shadow-lg">
                  <Server className="h-6 w-6 text-muted-foreground" />
                </div>
                <span className="text-[10px] font-mono">Internal Apps</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <style>{`
        @keyframes move {
          from { left: 0; }
          to { left: 100%; }
        }
      `}</style>
    </div>
  );
}

import { cn } from "@/lib/utils";