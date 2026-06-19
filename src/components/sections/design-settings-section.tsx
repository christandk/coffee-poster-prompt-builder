"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormData } from "@/lib/types";
import {
  TEMA_DESAIN_OPTIONS,
  GAYA_DESAIN_OPTIONS,
  TINGKAT_ORNAMEN_OPTIONS,
  POSISI_FOTO_OPTIONS,
} from "@/lib/types";
import { Palette, Layout, Layers, ImageIcon } from "lucide-react";

interface DesignSettingsSectionProps {
  formData: FormData;
  onChange: (field: keyof FormData, value: string) => void;
}

const selects = [
  {
    key: "temaDesain" as keyof FormData,
    label: "Tema Desain",
    options: TEMA_DESAIN_OPTIONS,
    icon: Palette,
  },
  {
    key: "gayaDesain" as keyof FormData,
    label: "Gaya Desain",
    options: GAYA_DESAIN_OPTIONS,
    icon: Layout,
  },
  {
    key: "tingkatOrnamen" as keyof FormData,
    label: "Tingkat Ornamen",
    options: TINGKAT_ORNAMEN_OPTIONS,
    icon: Layers,
  },
  {
    key: "posisiFoto" as keyof FormData,
    label: "Posisi Foto",
    options: POSISI_FOTO_OPTIONS,
    icon: ImageIcon,
  },
];

export function DesignSettingsSection({
  formData,
  onChange,
}: DesignSettingsSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {selects.map(({ key, label, options, icon: Icon }) => (
        <div key={key} className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2 text-foreground/80">
            <Icon className="h-3.5 w-3.5 text-coffee-light/60" />
            {label}
          </Label>
          <Select
            value={formData[key] as string}
            onValueChange={(value) => onChange(key, value ?? "")}
          >
            <SelectTrigger
              id={key}
              className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {options.map((option) => (
                <SelectItem
                  key={option}
                  value={option}
                  className="focus:bg-accent/50"
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ))}
    </div>
  );
}
