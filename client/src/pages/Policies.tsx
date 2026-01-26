import React from "react";
import { 
  Plus, 
  MoreVertical, 
  Search, 
  Filter, 
  Shield, 
  Globe, 
  Users, 
  Cloud 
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
          <h1 className="text-3xl font-display font-bold text-foreground">Access Policies</h1>
          <p className="text-muted-foreground mt-1">Manage zero-trust rules and resource allocation.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_-3px_hsl(var(--primary)/0.5)]">
          <Plus className="h-4 w-4 mr-2" />
          Create Policy
        </Button>
      </div>

      <div className="flex items-center gap-4 bg-card/30 p-4 rounded-lg border border-border/50">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search policies..." 
            className="pl-9 bg-background/50 border-border" 
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      <div className="grid gap-6">
        {policies.map((policy) => (
          <Card key={policy.id} className="glass-panel group transition-all hover:border-primary/30">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                
                {/* Icon Box */}
                <div className="h-12 w-12 rounded-lg bg-secondary/50 flex items-center justify-center border border-border group-hover:border-primary/50 group-hover:bg-primary/10 transition-colors">
                  {policy.type === 'Network' && <Shield className="h-6 w-6 text-primary" />}
                  {policy.type === 'Application' && <Cloud className="h-6 w-6 text-blue-400" />}
                  {policy.type === 'VPN' && <Globe className="h-6 w-6 text-purple-400" />}
                  {policy.type === 'QoS' && <Users className="h-6 w-6 text-amber-400" />}
                </div>

                {/* Main Info */}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display font-semibold text-lg">{policy.name}</h3>
                    <Badge variant={policy.status === 'active' ? 'default' : 'secondary'} className="uppercase text-[10px]">
                      {policy.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{policy.description}</p>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-muted-foreground tracking-wider">Resources</span>
                    <div className="flex gap-1 flex-wrap mt-1">
                      {policy.resources.map(r => (
                        <span key={r} className="px-1.5 py-0.5 rounded-sm bg-muted text-xs font-mono border border-border/50">{r}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-muted-foreground tracking-wider">User Group</span>
                    <span className="font-medium mt-1">{policy.users}</span>
                  </div>
                </div>

                {/* Actions */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit Policy</DropdownMenuItem>
                    <DropdownMenuItem>View Logs</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}