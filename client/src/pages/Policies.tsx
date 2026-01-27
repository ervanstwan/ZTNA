import React from "react";
import { Plus, MoreVertical, Search, Shield, Globe, Users, Cloud, Lock, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const initialPolicies = [
  { id: 1, name: "Engineering Access", desc: "Akses ke DB produksi.", res: ["AWS-Prod"], user: "Engineering", status: "active", type: "Network" },
  { id: 2, name: "HR Portal", desc: "Akses alat departemen HR.", res: ["Workday"], user: "HR", status: "active", type: "Application" },
];

export default function Policies() {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);

  const handleCreate = () => {
    setOpen(false);
    toast({ title: "Kebijakan Dibuat", description: "Kebijakan baru telah berhasil diaktifkan." });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Kebijakan Akses</h1>
          <p className="text-muted-foreground">Kelola aturan zero-trust dan aset jaringan.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" /> Tambah Kebijakan
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Buat Kebijakan Baru</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Nama Kebijakan</Label>
                <Input placeholder="Contoh: Akses Finance" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Tipe</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Pilih tipe" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="net">Network</SelectItem>
                      <SelectItem value="app">Application</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Grup Pengguna</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Pilih grup" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="eng">Engineering</SelectItem>
                      <SelectItem value="hr">HR</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleCreate}>Simpan Kebijakan</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Cari kebijakan..." className="pl-9" />
        </div>
      </div>

      <div className="grid gap-4">
        {initialPolicies.map((p) => (
          <Card key={p.id}>
            <CardContent className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  {p.type === 'Network' ? <Shield /> : <Cloud />}
                </div>
                <div>
                  <div className="font-bold flex items-center gap-2">
                    {p.name}
                    <Badge variant="outline" className="text-emerald-500 border-emerald-500/20 bg-emerald-500/10">Active</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div><span className="text-muted-foreground uppercase text-[10px] block">Grup</span>{p.user}</div>
                <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
