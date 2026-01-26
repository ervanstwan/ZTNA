import React from "react";
import { 
  ShieldAlert, 
  Activity, 
  Target, 
  Globe, 
  AlertTriangle,
  Zap,
  TrendingUp,
  History
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

const threatData = [
  { time: "00:00", threats: 12 },
  { time: "04:00", threats: 18 },
  { time: "08:00", threats: 45 },
  { time: "12:00", threats: 32 },
  { time: "16:00", threats: 28 },
  { time: "20:00", threats: 15 },
  { time: "23:59", threats: 10 },
];

const activeThreats = [
  { id: 1, type: "Brute Force", source: "103.45.2.11", target: "Auth_Gateway", severity: "Critical", status: "Blocked" },
  { id: 2, type: "SQL Injection", source: "User_Unknown", target: "Inventory_DB", severity: "High", status: "Mitigated" },
  { id: 3, type: "DDoS Attempt", source: "Botnet_Cluster_A", target: "Public_API", severity: "Medium", status: "Rate_Limited" },
];

export default function ThreatMonitor() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Threat Monitor</h1>
          <p className="text-muted-foreground mt-1">Live analysis of security incidents across the network.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="font-mono">
            <History className="h-4 w-4 mr-2" />
            Export Logs
          </Button>
          <Button size="sm" className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            <Zap className="h-4 w-4 mr-2" />
            Purge Active Threats
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="glass-panel border-t-4 border-t-destructive">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-destructive" />
              Critical Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono">03</div>
            <p className="text-xs text-muted-foreground mt-1">Requiring immediate attention</p>
          </CardContent>
        </Card>
        <Card className="glass-panel border-t-4 border-t-warning">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-warning" />
              Threat Velocity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-mono">+12%</div>
            <p className="text-xs text-muted-foreground mt-1">Increase in probe attempts</p>
          </CardContent>
        </Card>
        <Card className="glass-panel border-t-4 border-t-primary">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Top Target
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-mono truncate">AUTH_GATEWAY</div>
            <p className="text-xs text-muted-foreground mt-1">Primary attack vector</p>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-panel">
        <CardHeader>
          <CardTitle>Attack Trends (24h)</CardTitle>
          <CardDescription>Frequency of malicious activities detected</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={threatData}>
                <defs>
                  <linearGradient id="colorThreat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }} />
                <Area type="monotone" dataKey="threats" stroke="hsl(var(--destructive))" fillOpacity={1} fill="url(#colorThreat)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="glass-panel">
        <CardHeader>
          <CardTitle>Active Mitigation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeThreats.map((threat) => (
              <div key={threat.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/50">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{threat.type}</span>
                      <Badge variant="outline" className="text-[10px] uppercase">{threat.severity}</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">
                      Source: {threat.source} | Target: {threat.target}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">{threat.status}</Badge>
                  <div className="text-[10px] text-muted-foreground mt-1 font-mono uppercase tracking-tighter">Active Protection</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}