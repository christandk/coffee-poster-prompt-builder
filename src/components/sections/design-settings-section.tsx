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
import {
  TEMA_DESAIN_OPTIONS,
  GAYA_DESAIN_OPTIONS,
  TINGKAT_ORNAMEN_OPTIONS,
  POSISI_FOTO_OPTIONS,
} from "@/lib/types";
import { Palette, Layout, Layers, ImageIcon, Settings2 } from "lucide-react";

interface DesignSettingsSectionProps {
  formData: FormData;
  onChange: (field: keyof FormData, value: string) => void;
}

export function DesignSettingsSection({
  formData,
  onChange,
}: DesignSettingsSectionProps) {
  const isCustomTheme = formData.themeMode === "custom";

  return (
    <div className="space-y-4">
      {/* Theme Input Mode Toggle */}
      <div className="flex items-center gap-4 bg-background/30 p-1.5 rounded-lg border border-border/40 w-fit">
        <button
          type="button"
          onClick={() => onChange("themeMode", "preset")}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
            !isCustomTheme
              ? "bg-white text-foreground shadow-sm border border-border/50"
              : "text-muted-foreground hover:text-foreground hover:bg-white/50"
          }`}
        >
          Preset Themes
        </button>
        <button
          type="button"
          onClick={() => onChange("themeMode", "custom")}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
            isCustomTheme
              ? "bg-white text-foreground shadow-sm border border-border/50"
              : "text-muted-foreground hover:text-foreground hover:bg-white/50"
          }`}
        >
          Custom Input
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Tema Desain */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2 text-foreground/80">
            <Palette className="h-3.5 w-3.5 text-coffee-light/60" />
            Tema Desain
          </Label>
          {isCustomTheme ? (
            <Input
              value={formData.customTemaDesain}
              onChange={(e) => onChange("customTemaDesain", e.target.value)}
              placeholder="e.g. Futuristic Cyberpunk Coffee"
              className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200"
            />
          ) : (
            <Select
              value={formData.temaDesain}
              onValueChange={(value) => onChange("temaDesain", value ?? "")}
            >
              <SelectTrigger className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {TEMA_DESAIN_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option} className="focus:bg-accent/50">
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* Gaya Desain */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2 text-foreground/80">
            <Layout className="h-3.5 w-3.5 text-coffee-light/60" />
            Gaya Desain
          </Label>
          {isCustomTheme ? (
            <Input
              value={formData.customGayaDesain}
              onChange={(e) => onChange("customGayaDesain", e.target.value)}
              placeholder="e.g. 3D Rendered, Neon Highlights"
              className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200"
            />
          ) : (
            <Select
              value={formData.gayaDesain}
              onValueChange={(value) => onChange("gayaDesain", value ?? "")}
            >
              <SelectTrigger className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {GAYA_DESAIN_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option} className="focus:bg-accent/50">
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* Tingkat Ornamen */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2 text-foreground/80">
            <Layers className="h-3.5 w-3.5 text-coffee-light/60" />
            Tingkat Ornamen
          </Label>
          <Select
            value={formData.tingkatOrnamen}
            onValueChange={(value) => onChange("tingkatOrnamen", value ?? "")}
          >
            <SelectTrigger className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {TINGKAT_ORNAMEN_OPTIONS.map((option) => (
                <SelectItem key={option} value={option} className="focus:bg-accent/50">
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Posisi Foto */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2 text-foreground/80">
            <ImageIcon className="h-3.5 w-3.5 text-coffee-light/60" />
            Posisi Foto
          </Label>
          <Select
            value={formData.posisiFoto}
            onValueChange={(value) => onChange("posisiFoto", value ?? "")}
          >
            <SelectTrigger className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {POSISI_FOTO_OPTIONS.map((option) => (
                <SelectItem key={option} value={option} className="focus:bg-accent/50">
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Jumlah Foto */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2 text-foreground/80">
            <ImageIcon className="h-3.5 w-3.5 text-coffee-light/60" />
            Jumlah Foto
          </Label>
          <Select
            value={formData.jumlahFoto || "Single Image"}
            onValueChange={(value) => onChange("jumlahFoto", value ?? "")}
          >
            <SelectTrigger className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="Single Image" className="focus:bg-accent/50">
                Single Image
              </SelectItem>
              <SelectItem value="Multiple Images" className="focus:bg-accent/50">
                Multiple Images
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
