"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { AdditionalInfo } from "@/lib/types";

interface AdditionalInfoSectionProps {
  items: AdditionalInfo[];
  onChange: (items: AdditionalInfo[]) => void;
}

export function AdditionalInfoSection({
  items,
  onChange,
}: AdditionalInfoSectionProps) {
  const addItem = () => {
    onChange([...items, { label: "", value: "" }]);
  };

  const removeItem = (index: number) => {
    if (items.length <= 1) return;
    onChange(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof AdditionalInfo, value: string) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {items.length === 0 ? (
        <div className="text-center py-6 text-muted-foreground/50 text-sm border border-dashed border-border/40 rounded-lg">
          No additional info added yet
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item, index) => (
            <div
              key={index}
              className="group flex items-center gap-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center justify-center w-6 h-6 rounded-md bg-coffee/10 text-coffee-light text-xs font-semibold shrink-0">
                {index + 1}
              </div>
              <GripVertical className="h-4 w-4 text-muted-foreground/30 shrink-0 hidden sm:block" />
              <div className="flex-1 flex gap-2">
                <Input
                  value={item.label}
                  onChange={(e) => updateItem(index, "label", e.target.value)}
                  placeholder="Label (e.g. Yield)"
                  className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200 placeholder:text-muted-foreground/40"
                />
                <Input
                  value={item.value}
                  onChange={(e) => updateItem(index, "value", e.target.value)}
                  placeholder="Value (e.g. 150ml)"
                  className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200 placeholder:text-muted-foreground/40"
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeItem(index)}
                disabled={items.length <= 1}
                className="h-9 w-9 shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200 disabled:opacity-30"
                aria-label={`Remove item ${index + 1}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        onClick={addItem}
        className="w-full border-dashed border-border/60 text-muted-foreground hover:text-coffee-light hover:border-coffee-light/40 hover:bg-coffee/5 transition-all duration-200"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Custom Info
      </Button>
    </div>
  );
}
