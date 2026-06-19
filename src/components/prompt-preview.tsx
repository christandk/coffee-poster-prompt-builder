"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Copy, Check, FileText, Sparkles } from "lucide-react";

interface PromptPreviewProps {
  prompt: string;
  isGenerating: boolean;
}

export function PromptPreview({ prompt, isGenerating }: PromptPreviewProps) {
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current && prompt) {
      textareaRef.current.scrollTop = 0;
    }
  }, [prompt]);

  const handleCopy = async () => {
    if (!prompt) return;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      toast.success("Prompt copied successfully", {
        description: "Paste it into ChatGPT to generate your coffee poster.",
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = prompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      toast.success("Prompt copied successfully", {
        description: "Paste it into ChatGPT to generate your coffee poster.",
      });
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const wordCount = prompt
    ? prompt.split(/\s+/).filter((w) => w.length > 0).length
    : 0;
  const charCount = prompt ? prompt.length : 0;

  return (
    <Card className="glass-card border-border/40 glow-border overflow-hidden">
      <CardHeader className="pb-3 space-y-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-coffee/15 flex items-center justify-center">
              <FileText className="h-4 w-4 text-coffee-light" />
            </div>
            <span>Prompt Preview</span>
          </CardTitle>
          {prompt && (
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="text-[10px] font-medium bg-coffee/10 text-coffee-light border-0"
              >
                {wordCount} words
              </Badge>
              <Badge
                variant="secondary"
                className="text-[10px] font-medium bg-coffee/10 text-coffee-light border-0"
              >
                {charCount} chars
              </Badge>
            </div>
          )}
        </div>
        {prompt && (
          <Button
            onClick={handleCopy}
            className={`w-full transition-all duration-300 font-medium ${
              copied
                ? "bg-green-600 hover:bg-green-700 text-white"
                : "bg-coffee hover:bg-coffee-light text-white"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Copy Prompt
              </>
            )}
          </Button>
        )}
      </CardHeader>
      <CardContent className="pt-0">
        {isGenerating ? (
          <div className="h-[400px] flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <div className="h-12 w-12 rounded-full border-2 border-coffee/20 border-t-coffee-light animate-spin" />
              <Sparkles className="h-5 w-5 text-coffee-light absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <p className="text-sm text-muted-foreground animate-pulse">
              Generating your prompt...
            </p>
          </div>
        ) : prompt ? (
          <Textarea
            ref={textareaRef}
            value={prompt}
            readOnly
            className="min-h-[400px] lg:min-h-[600px] bg-background/30 border-border/30 text-sm leading-relaxed font-mono resize-none focus:ring-0 focus:border-border/30 text-foreground/80 selection:bg-coffee/20"
          />
        ) : (
          <div className="h-[400px] flex flex-col items-center justify-center gap-4 text-center px-6">
            <div className="h-16 w-16 rounded-2xl bg-coffee/8 flex items-center justify-center">
              <Sparkles className="h-7 w-7 text-coffee/30" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground/70 mb-1">
                No prompt generated yet
              </p>
              <p className="text-xs text-muted-foreground/40 max-w-[240px]">
                Fill in the form and click &quot;Generate Prompt&quot; to create
                your coffee poster prompt.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
