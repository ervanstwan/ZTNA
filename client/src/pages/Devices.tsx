import React from "react";
import { 
  Laptop, 
  Smartphone, 
  Tablet, 
  CheckCircle2, 
  AlertCircle, 
  XCircle,
  MoreHorizontal,
  RefreshCw,
  Cloud // Added Cloud to imports
} from "lucide-react";
import { cn } from "@/lib/utils"; // Moved to top
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

const devices = [
  { id: "D-001", name: "MacBook Pro M2", user: "Alice Chen", type: "Laptop", os: "macOS 14.2", ip: "10.0.4.23", status: "Healthy", score: 98, lastSeen: "Just now" },
  { id: "D-002", name: "ThinkPad X1", user: "Bob Smith", type: "Laptop", os: "Windows 11", ip: "10.0.4.45", status: "Warning", score: 72, lastSeen: "5m ago" },
  { id: "D-003", name: "iPhone 15", user: "Alice Chen", type: "Mobile", os: "iOS 17.3", ip: "10.0.5.12", status: "Healthy", score: 95, lastSeen: "12m ago" },
  { id: "D-004", name: "DevServer-01", user: "System", type: "Server", os: "Ubuntu 22.04", ip: "192.168.1.5", status: "Healthy", score: 100, lastSeen: "1m ago" },
  { id: "D-005", name: "Pixel 7", user: "Carol Danvers", type: "Mobile", os: "Android 14", ip: "10.0.5.18", status: "Blocked", score: 45, lastSeen: "2d ago" },
];

export default function Devices() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Device Inventory</h1>
          <p className="text-muted-foreground mt-1">Monitor endpoint health and compliance posture.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Refresh Status
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Managed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">1,402</div>
            <div className="h-1 w-full bg-muted mt-3 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-3/4 rounded-full" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono text-emerald-500">94.2%</div>
            <div className="h-1 w-full bg-muted mt-3 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 w-[94.2%] rounded-full" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">At Risk</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono text-warning">18</div>
            <div className="h-1 w-full bg-muted mt-3 rounded-full overflow-hidden">
              <div className="h-full bg-warning w-[5%] rounded-full" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-panel">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-border">
                <TableHead className="w-[50px]"></TableHead>
                <TableHead>Device Name</TableHead>
                <TableHead>User</TableHead>
                <TableHead>OS / IP</TableHead>
                <TableHead>Health Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {devices.map((device) => (
                <TableRow key={device.id} className="hover:bg-muted/20 border-border/50 group">
                  <TableCell>
                    {device.type === 'Laptop' && <Laptop className="h-4 w-4 text-muted-foreground" />}
                    {device.type === 'Mobile' && <Smartphone className="h-4 w-4 text-muted-foreground" />}
                    {device.type === 'Server' && <Cloud className="h-4 w-4 text-muted-foreground" />}
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{device.name}</div>
                    <div className="text-xs text-muted-foreground font-mono">{device.id}</div>
                  </TableCell>
                  <TableCell>{device.user}</TableCell>
                  <TableCell>
                    <div className="text-sm">{device.os}</div>
                    <div className="text-xs text-muted-foreground font-mono">{device.ip}</div>
                  </TableCell>
                  <TableCell className="w-[200px]">
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "font-mono font-bold w-8 text-right",
                        device.score > 90 ? "text-emerald-500" : 
                        device.score > 70 ? "text-yellow-500" : "text-red-500"
                      )}>
                        {device.score}
                      </span>
                      <Progress 
                        value={device.score} 
                        className="h-2 flex-1 bg-muted" 
                        indicatorClassName={cn(
                          device.score > 90 ? "bg-emerald-500" : 
                          device.score > 70 ? "bg-yellow-500" : "bg-red-500"
                        )}
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {device.status === 'Healthy' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                      {device.status === 'Warning' && <AlertCircle className="h-4 w-4 text-yellow-500" />}
                      {device.status === 'Blocked' && <XCircle className="h-4 w-4 text-red-500" />}
                      <span className="text-sm">{device.status}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Run Scan</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Quarantine Device</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}