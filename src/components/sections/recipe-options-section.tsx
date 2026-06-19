"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormData } from "@/lib/types";
import { BIJI_KOPI_OPTIONS, ICE_CUBE_METHOD_OPTIONS } from "@/lib/types";
import { Bean, Snowflake, Scale, Droplets } from "lucide-react";

interface RecipeOptionsSectionProps {
  formData: FormData;
  onChange: (field: keyof FormData, value: string) => void;
}

export function RecipeOptionsSection({
  formData,
  onChange,
}: RecipeOptionsSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label className="text-sm font-medium flex items-center gap-2 text-foreground/80">
          <Bean className="h-3.5 w-3.5 text-coffee-light/60" />
          Biji Kopi
        </Label>
        <Select
          value={formData.bijiKopi}
          onValueChange={(v) => onChange("bijiKopi", v ?? "")}
        >
          <SelectTrigger
            id="bijiKopi"
            className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            {BIJI_KOPI_OPTIONS.map((opt) => (
              <SelectItem key={opt} value={opt} className="focus:bg-accent/50">
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium flex items-center gap-2 text-foreground/80">
          <Snowflake className="h-3.5 w-3.5 text-coffee-light/60" />
          Ice Cube Method
        </Label>
        <Select
          value={formData.iceCubeMethod}
          onValueChange={(v) => onChange("iceCubeMethod", v ?? "")}
        >
          <SelectTrigger
            id="iceCubeMethod"
            className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            {ICE_CUBE_METHOD_OPTIONS.map((opt) => (
              <SelectItem key={opt} value={opt} className="focus:bg-accent/50">
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="jumlahIceCube"
          className="text-sm font-medium flex items-center gap-2 text-foreground/80"
        >
          <Scale className="h-3.5 w-3.5 text-coffee-light/60" />
          Jumlah Ice Cube
        </Label>
        <Input
          id="jumlahIceCube"
          value={formData.jumlahIceCube}
          onChange={(e) => onChange("jumlahIceCube", e.target.value)}
          placeholder="e.g., 86gr"
          className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200 placeholder:text-muted-foreground/40"
        />
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="yield"
          className="text-sm font-medium flex items-center gap-2 text-foreground/80"
        >
          <Droplets className="h-3.5 w-3.5 text-coffee-light/60" />
          Yield
        </Label>
        <Input
          id="yield"
          value={formData.yield}
          onChange={(e) => onChange("yield", e.target.value)}
          placeholder="e.g., 171.2ml"
          className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200 placeholder:text-muted-foreground/40"
        />
      </div>
    </div>
  );
}
