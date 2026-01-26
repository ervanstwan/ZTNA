import React from "react";
import { 
  Settings as SettingsIcon, 
  Lock, 
  Key, 
  UserCircle, 
  Database,
  Bell,
  Cpu,
  Save
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Settings() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground">System Configuration</h1>
        <p className="text-muted-foreground mt-1">Global security parameters and administrator settings.</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-card/50 border border-border mb-8">
          <TabsTrigger value="general" className="gap-2"><SettingsIcon className="h-4 w-4" /> General</TabsTrigger>
          <TabsTrigger value="security" className="gap-2"><Lock className="h-4 w-4" /> Security</TabsTrigger>
          <TabsTrigger value="auth" className="gap-2"><Key className="h-4 w-4" /> Authentication</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle>Organization Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="org-name">Sentinel Instance Name</Label>
                <Input id="org-name" defaultValue="Sentinel HQ - US East" className="bg-background/50" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="admin-email">Emergency Admin Email</Label>
                <Input id="admin-email" defaultValue="admin-sec@sentinel.hq" className="bg-background/50" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-panel">
            <CardHeader>
              <CardTitle>Node Notifications</CardTitle>
              <CardDescription>Alert routing for system events</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Slack Integration</Label>
                  <p className="text-xs text-muted-foreground">Send security alerts to #security-ops</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Critical Email Alerts</Label>
                  <p className="text-xs text-muted-foreground">Notify admins immediately of critical threats</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle>Advanced ZTNA Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Strict Device Posture</Label>
                  <p className="text-xs text-muted-foreground">Deny access if device health score is below 70</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Continuous Verification</Label>
                  <p className="text-xs text-muted-foreground">Re-verify session tokens every 15 minutes</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button className="bg-primary text-primary-foreground gap-2">
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}