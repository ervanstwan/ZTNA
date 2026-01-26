import React from "react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from "recharts";
import { 
  ShieldCheck, 
  ShieldAlert, 
  Users, 
  Globe, 
  ArrowUpRight, 
  ArrowDownRight, 
  AlertTriangle,
  Activity
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock Data
const trafficData = [
  { time: "00:00", inbound: 4000, outbound: 2400 },
  { time: "04:00", inbound: 3000, outbound: 1398 },
  { time: "08:00", inbound: 2000, outbound: 9800 },
  { time: "12:00", inbound: 2780, outbound: 3908 },
  { time: "16:00", inbound: 1890, outbound: 4800 },
  { time: "20:00", inbound: 2390, outbound: 3800 },
  { time: "23:59", inbound: 3490, outbound: 4300 },
];

const deviceHealthData = [
  { name: "Compliant", value: 400 },
  { name: "At Risk", value: 30 },
  { name: "Blocked", value: 15 },
];

const COLORS = ["hsl(var(--primary))", "hsl(var(--warning))", "hsl(var(--destructive))"];

const threatLogs = [
  { id: 1, type: "Malware Blocked", source: "192.168.1.45", target: "Finance_DB", time: "2 mins ago", severity: "high" },
  { id: 2, type: "Unauthorized Access", source: "User_JSmith", target: "HR_Portal", time: "15 mins ago", severity: "medium" },
  { id: 3, type: "Policy Violation", source: "Device_MacBook_Pro", target: "Gateway_US_East", time: "42 mins ago", severity: "low" },
  { id: 4, type: "Anomalous Traffic", source: "External_IP", target: "Public_API", time: "1 hour ago", severity: "high" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Security Overview</h1>
          <p className="text-muted-foreground mt-1">Real-time network monitoring and threat intelligence.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-card/50 px-4 py-2 rounded-full border border-border/50">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Live Monitoring Active
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-panel border-l-4 border-l-primary hover:bg-card/80 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">1,284</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <ArrowUpRight className="h-3 w-3 text-emerald-500 mr-1" />
              +12.5% from last hour
            </p>
          </CardContent>
        </Card>

        <Card className="glass-panel border-l-4 border-l-destructive hover:bg-card/80 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Threats Blocked</CardTitle>
            <ShieldAlert className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">24</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <ArrowDownRight className="h-3 w-3 text-emerald-500 mr-1" />
              -4% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card className="glass-panel border-l-4 border-l-blue-500 hover:bg-card/80 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Network Load</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">45.2 TB</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <Globe className="h-3 w-3 mr-1" />
              Global Gateway Traffic
            </p>
          </CardContent>
        </Card>

        <Card className="glass-panel border-l-4 border-l-emerald-500 hover:bg-card/80 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">99.9%</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              All services operational
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Charts Area */}
      <div className="grid gap-4 md:grid-cols-7">
        <Card className="glass-panel col-span-4">
          <CardHeader>
            <CardTitle>Network Traffic Analysis</CardTitle>
            <CardDescription>Inbound vs Outbound traffic over the last 24h</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficData}>
                  <defs>
                    <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8884d8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="time" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `${value / 1000}k`}
                  />
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                    itemStyle={{ color: "hsl(var(--foreground))" }}
                  />
                  <Area type="monotone" dataKey="inbound" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorIn)" strokeWidth={2} />
                  <Area type="monotone" dataKey="outbound" stroke="#8884d8" fillOpacity={1} fill="url(#colorOut)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-panel col-span-3">
          <CardHeader>
            <CardTitle>Device Posture</CardTitle>
            <CardDescription>Compliance status of connected endpoints</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceHealthData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {deviceHealthData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0)" />
                    ))}
                  </Pie>
                  <Tooltip 
                     contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                     itemStyle={{ color: "hsl(var(--foreground))" }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                <span className="text-3xl font-bold font-mono">{deviceHealthData.reduce((a, b) => a + b.value, 0)}</span>
                <span className="text-xs text-muted-foreground uppercase">Devices</span>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-2">
              {deviceHealthData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <span>{entry.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Logs Table */}
      <Card className="glass-panel">
        <CardHeader>
          <CardTitle>Recent Security Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/30 border-b border-border">
                <tr>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Source</th>
                  <th className="px-4 py-3 font-medium">Target</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {threatLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground flex items-center gap-2">
                      {log.severity === 'high' ? (
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                      ) : (
                        <ShieldAlert className="h-4 w-4 text-warning" />
                      )}
                      {log.type}
                    </td>
                    <td className="px-4 py-3 font-mono text-muted-foreground">{log.source}</td>
                    <td className="px-4 py-3 font-mono text-primary/80">{log.target}</td>
                    <td className="px-4 py-3 text-muted-foreground">{log.time}</td>
                    <td className="px-4 py-3 text-right">
                      <Badge variant={log.severity === 'high' ? 'destructive' : 'secondary'} className="uppercase text-[10px]">
                        {log.severity === 'high' ? 'Blocked' : 'Investigating'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}