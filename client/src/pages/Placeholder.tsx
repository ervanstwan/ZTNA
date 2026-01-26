import React from "react";
import { Construction, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";

export default function PlaceholderPage() {
  const [location] = useLocation();
  
  // Extract the page title from the path
  const title = location.split('/')[1] || "Module";
  const formattedTitle = title.charAt(0).toUpperCase() + title.slice(1);

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col items-center justify-center space-y-6 text-center animate-in fade-in duration-500">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
        <div className="relative bg-card border border-primary/30 p-8 rounded-2xl shadow-2xl">
          <Construction className="h-16 w-16 text-primary animate-pulse" />
        </div>
      </div>
      
      <div className="space-y-2 max-w-md">
        <h1 className="text-3xl font-display font-bold text-foreground">
          {formattedTitle}
        </h1>
        <p className="text-muted-foreground">
          This ZTNA module is currently under active development. 
          Security protocols are being established.
        </p>
      </div>

      <div className="flex gap-4">
        <Link href="/">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Return to Dashboard
          </Button>
        </Link>
        <Button className="gap-2 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20">
          Notify when ready
        </Button>
      </div>
    </div>
  );
}