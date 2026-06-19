"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, GripVertical } from "lucide-react";

interface DynamicListSectionProps {
  items: string[];
  onChange: (items: string[]) => void;
  placeholder: string;
  addLabel: string;
  emptyMessage: string;
}

export function DynamicListSection({
  items,
  onChange,
  placeholder,
  addLabel,
  emptyMessage,
}: DynamicListSectionProps) {
  const addItem = () => {
    onChange([...items, ""]);
  };

  const removeItem = (index: number) => {
    if (items.length <= 1) return;
    onChange(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, value: string) => {
    const updated = [...items];
    updated[index] = value;
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {items.length === 0 ? (
        <div className="text-center py-6 text-muted-foreground/50 text-sm border border-dashed border-border/40 rounded-lg">
          {emptyMessage}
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
              <Input
                value={item}
                onChange={(e) => updateItem(index, e.target.value)}
                placeholder={`${placeholder} ${index + 1}`}
                className="bg-background/50 border-border/60 focus:border-coffee-light/50 transition-all duration-200 flex-1 placeholder:text-muted-foreground/40"
              />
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
        {addLabel}
      </Button>
    </div>
  );
}
