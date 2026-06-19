"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormData } from "@/lib/types";
import { Coffee, FileText, UserCircle, Type } from "lucide-react";

interface BasicInfoSectionProps {
  formData: FormData;
  onChange: (field: keyof FormData, value: string) => void;
}

const fields = [
  {
    key: "namaMinuman" as keyof FormData,
    label: "Nama Minuman",
    placeholder: "e.g., Iced Caramel Latte",
    icon: Coffee,
    required: true,
  },
  {
    key: "subJudul" as keyof FormData,
    label: "Sub Judul",
    placeholder: "e.g., Premium Cold Brew Series",
    icon: Type,
    required: true,
  },
  {
    key: "beverageDuplicationBy" as keyof FormData,
    label: "Beverage Duplication By",
    placeholder: "e.g., John Coffee Lab",
    icon: UserCircle,
    required: false,
  },
  {
    key: "recipeTutorBy" as keyof FormData,
    label: "Recipe & Tutor By",
    placeholder: "e.g., Coffee Master Academy",
    icon: UserCircle,
    required: false,
  },
  {
    key: "footerKecil" as keyof FormData,
    label: "Footer Kecil",
    placeholder: "e.g., @coffeelabs",
    icon: FileText,
    required: false,
  },
  {
    key: "footerBesar" as keyof FormData,
    label: "Footer Besar",
    placeholder: "e.g., COFFEE LABS INDONESIA",
    icon: FileText,
    required: false,
  },
];

export function BasicInfoSection({ formData, onChange }: BasicInfoSectionProps) {
  return (
    <div className="space-y-4">
      {fields.map(({ key, label, placeholder, icon: Icon, required }) => (
        <div key={key} className="space-y-2">
          <Label
            htmlFor={key}
            className="text-sm font-medium flex items-center gap-2 text-foreground/80"
          >
            <Icon className="h-3.5 w-3.5 text-coffee-light/60" />
            {label}
            {required && <span className="text-amber-warm text-xs">*</span>}
          </Label>
          <Input
            id={key}
            value={formData[key] as string}
            onChange={(e) => onChange(key, e.target.value)}
            placeholder={placeholder}
            className="bg-background/50 border-border/60 focus:border-coffee-light/50 focus:ring-coffee-light/20 transition-all duration-200 placeholder:text-muted-foreground/40"
          />
        </div>
      ))}
    </div>
  );
}
