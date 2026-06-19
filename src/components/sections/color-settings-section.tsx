"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRESET_COLORS } from "@/lib/types";
import { Plus, X, Paintbrush } from "lucide-react";

interface ColorSettingsSectionProps {
  colors: string[];
  onChange: (colors: string[]) => void;
}

export function ColorSettingsSection({
  colors,
  onChange,
}: ColorSettingsSectionProps) {
  const [customColor, setCustomColor] = useState("");

  const addColor = (colorName: string) => {
    if (!colors.includes(colorName)) {
      onChange([...colors, colorName]);
    }
  };

  const removeColor = (colorName: string) => {
    onChange(colors.filter((c) => c !== colorName));
  };

  const addCustomColor = () => {
    const trimmed = customColor.trim();
    if (trimmed && !colors.includes(trimmed)) {
      onChange([...colors, trimmed]);
      setCustomColor("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustomColor();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-sm font-medium flex items-center gap-2 text-foreground/80 mb-3">
          <Paintbrush className="h-3.5 w-3.5 text-coffee-light/60" />
          Pilih Warna
          <span className="text-amber-warm text-xs">*</span>
        </Label>

        {/* Selected colors */}
        {colors.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4 p-3 rounded-lg bg-background/30 border border-border/40">
            {colors.map((color) => {
              const preset = PRESET_COLORS.find((p) => p.name === color);
              return (
                <Badge
                  key={color}
                  variant="secondary"
                  className="pl-2 pr-1 py-1.5 text-xs font-medium gap-1.5 bg-secondary/80 hover:bg-secondary border-border/40 transition-all duration-200 group"
                >
                  {preset && (
                    <span
                      className="w-3 h-3 rounded-full border border-white/20 shrink-0"
                      style={{ backgroundColor: preset.value }}
                    />
                  )}
                  {color}
                  <button
                    onClick={() => removeColor(color)}
                    className="ml-0.5 p-0.5 rounded-full hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors"
                    aria-label={`Remove ${color}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              );
            })}
          </div>
        )}

        {/* Preset colors grid */}
        <div className="grid grid-cols-4 sm:grid-cols-4 gap-2 mb-4">
          {PRESET_COLORS.map((preset) => {
            const isSelected = colors.includes(preset.name);
            return (
              <button
                key={preset.name}
                onClick={() =>
                  isSelected ? removeColor(preset.name) : addColor(preset.name)
                }
                className={`group relative flex items-center gap-2 px-2.5 py-2 rounded-lg border text-xs font-medium transition-all duration-200 ${
                  isSelected
                    ? "border-coffee-light/50 bg-coffee/10 text-foreground shadow-sm"
                    : "border-border/40 bg-background/30 text-muted-foreground hover:border-coffee-light/30 hover:bg-background/50"
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-white/15 shrink-0 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: preset.value }}
                />
                <span className="truncate">{preset.name}</span>
                {isSelected && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-coffee-light flex items-center justify-center">
                    <svg
                      className="w-2.5 h-2.5 text-background"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Custom color input */}
        <div className="flex gap-2">
          <Input
            value={customColor}
            onChange={(e) => setCustomColor(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Custom color name..."
            className="bg-background/50 border-border/60 focus:border-coffee-light/50 flex-1 placeholder:text-muted-foreground/40"
          />
          <Button
            type="button"
            onClick={addCustomColor}
            disabled={!customColor.trim()}
            size="sm"
            className="bg-coffee hover:bg-coffee-light text-white font-medium px-4 transition-all duration-200 disabled:opacity-40"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
