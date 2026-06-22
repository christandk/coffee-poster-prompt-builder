"use client";

import { useState, useCallback, useMemo, useRef } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

import { BasicInfoSection } from "@/components/sections/basic-info-section";
import { DesignSettingsSection } from "@/components/sections/design-settings-section";
import { ColorSettingsSection } from "@/components/sections/color-settings-section";
import { RecipeOptionsSection } from "@/components/sections/recipe-options-section";
import { AdditionalInfoSection } from "@/components/sections/additional-info-section";
import { DynamicListSection } from "@/components/sections/dynamic-list-section";
import { PromptPreview } from "@/components/prompt-preview";
import { generatePrompt, validateForm } from "@/lib/prompt-generator";
import { FormData, AdditionalInfo, defaultV60FormData, defaultCustomFormData } from "@/lib/types";

import {
  Coffee,
  Sparkles,
  RotateCcw,
  Info,
  Palette,
  Paintbrush,
  Bean,
  ChefHat,
  Wrench,
  ListOrdered,
  Zap,
  LayoutTemplate,
  FileQuestion,
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"v60" | "custom">("v60");
  
  const [v60FormData, setV60FormData] = useState<FormData>({ ...defaultV60FormData });
  const [customFormData, setCustomFormData] = useState<FormData>({ ...defaultCustomFormData });
  
  const formData = activeTab === "v60" ? v60FormData : customFormData;
  const setFormData = activeTab === "v60" ? setV60FormData : setCustomFormData;

  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [openAccordions, setOpenAccordions] = useState<string[]>([
    "basic-info",
    "design-settings",
  ]);

  const handleFieldChange = useCallback(
    (field: keyof FormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    [setFormData]
  );

  const handleColorsChange = useCallback((colors: string[]) => {
    setFormData((prev) => ({ ...prev, colors }));
  }, [setFormData]);

  const handleIngredientsChange = useCallback((ingredients: string[]) => {
    setFormData((prev) => ({ ...prev, ingredients }));
  }, [setFormData]);

  const handleToolsChange = useCallback((tools: string[]) => {
    setFormData((prev) => ({ ...prev, tools }));
  }, [setFormData]);

  const handleDirectionsChange = useCallback((directions: string[]) => {
    setFormData((prev) => ({ ...prev, directions }));
  }, [setFormData]);

  const handleAdditionalInfoChange = useCallback((additionalInfo: AdditionalInfo[]) => {
    setFormData((prev) => ({ ...prev, additionalInfo }));
  }, [setFormData]);

  const previewRef = useRef<HTMLDivElement>(null);

  const handleGenerate = useCallback(async () => {
    const errors = validateForm(formData, activeTab);
    if (errors.length > 0) {
      errors.forEach((error) =>
        toast.error(error, {
          style: {
            background: "white",
            border: "1px solid oklch(0.55 0.22 25 / 0.3)",
            color: "oklch(0.18 0.01 55)",
          },
        })
      );
      // Open all accordions to show errors
      setOpenAccordions([
        "basic-info",
        "design-settings",
        "color-settings",
        "recipe-options",
        "additional-info",
        "ingredients",
        "tools",
        "directions",
      ]);
      return;
    }

    setIsGenerating(true);
    // Simulate brief generation delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 800));
    const prompt = generatePrompt(formData, activeTab);
    setGeneratedPrompt(prompt);
    setIsGenerating(false);
    toast.success("Prompt generated successfully!", {
      description: "You can now copy it and paste into ChatGPT.",
    });

    // Auto-scroll to preview on mobile devices
    if (window.innerWidth < 1024 && previewRef.current) {
      setTimeout(() => {
        previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [formData, activeTab]);

  const handleReset = useCallback(() => {
    if (activeTab === "v60") {
      setV60FormData({ ...defaultV60FormData });
    } else {
      setCustomFormData({ ...defaultCustomFormData });
    }
    setGeneratedPrompt("");
    setOpenAccordions(["basic-info", "design-settings"]);
    toast("Form has been reset", {
      description: `All fields in the ${activeTab === "v60" ? "V60" : "Custom"} tab have been cleared to defaults.`,
    });
    
    // Auto-scroll to top on mobile
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activeTab]);

  const completionPercentage = useMemo(() => {
    const filledFields = [
      formData.namaMinuman,
      formData.subJudul,
      formData.beverageDuplicationBy,
      formData.recipeTutorBy,
    ].filter((f) => f.trim() !== "").length;
    const totalRequiredFields = 2;
    return Math.min(
      Math.round(
        ((filledFields +
          (formData.colors.length > 0 ? 1 : 0) +
          (formData.ingredients.filter((i) => i.trim()).length > 0 ? 1 : 0) +
          (formData.tools.filter((t) => t.trim()).length > 0 ? 1 : 0) +
          (formData.directions.filter((d) => d.trim()).length > 0 ? 1 : 0)) /
          (totalRequiredFields + 4)) *
          100
      ),
      100
    );
  }, [formData]);

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-white/80 backdrop-blur-xl">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-coffee-light to-coffee flex items-center justify-center shadow-lg shadow-coffee/20">
              <Coffee className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold gradient-text leading-tight">
                Coffee Poster Prompt Builder
              </h1>
              <p className="text-[10px] sm:text-xs text-muted-foreground/60 hidden sm:block">
                Generate prompts for ChatGPT Image Generator
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="h-1.5 w-24 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-coffee to-coffee-light transition-all duration-500 ease-out"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
              <span className="text-[10px] text-muted-foreground/50 font-medium">
                {completionPercentage}%
              </span>
            </div>
            <Badge
              variant="secondary"
              className="text-[10px] bg-coffee/10 text-coffee-light border-0 hidden sm:flex"
            >
              <Zap className="h-3 w-3 mr-1" />
              No AI API
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "v60" | "custom")} className="w-full">
          <div className="flex flex-col lg:flex-row gap-6">
            
            {/* Left Column - Form */}
            <div className="lg:w-7/12 space-y-4">
              <div className="flex justify-between items-end">
                <TabsList className="bg-background/50 border border-border/50 h-11 p-1">
                  <TabsTrigger value="v60" className="px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-coffee">
                    <Coffee className="h-4 w-4 mr-2" />
                    V60 Japanese
                  </TabsTrigger>
                  <TabsTrigger value="custom" className="px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-coffee">
                    <LayoutTemplate className="h-4 w-4 mr-2" />
                    Custom Poster
                  </TabsTrigger>
                </TabsList>
              </div>

              <Card className="glass-card border-border/40 overflow-hidden">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-coffee-light" />
                    {activeTab === "v60" ? "V60 Recipe Prompt" : "Custom Poster Prompt"}
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground/60">
                    {activeTab === "v60" 
                      ? "Fill in the details below to generate a ChatGPT image prompt specifically tailored for a V60 Japanese coffee poster."
                      : "Create a flexible prompt for any type of poster. You can use custom themes, styles, and dynamic additional info."}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-2">
                  <Accordion
                    multiple
                    value={openAccordions}
                    onValueChange={(value) => setOpenAccordions(value as string[])}
                    className="space-y-2"
                  >
                    {/* Section 1: Basic Information */}
                    <AccordionItem
                      value="basic-info"
                      className="border border-border/30 rounded-xl px-4 data-[state=open]:bg-secondary/20 transition-colors duration-200"
                    >
                      <AccordionTrigger className="py-3 hover:no-underline group">
                        <div className="flex items-center gap-3">
                          <div className="h-7 w-7 rounded-lg bg-coffee/10 flex items-center justify-center group-hover:bg-coffee/20 transition-colors">
                            <Info className="h-3.5 w-3.5 text-coffee-light" />
                          </div>
                          <div className="text-left">
                            <span className="text-sm font-medium">
                              Basic Information
                            </span>
                            <span className="text-[10px] text-muted-foreground/50 block">
                              Nama minuman, subtitle, credits
                            </span>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 pt-1">
                        <BasicInfoSection
                          formData={formData}
                          onChange={handleFieldChange}
                        />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Section 2: Design Settings */}
                    <AccordionItem
                      value="design-settings"
                      className="border border-border/30 rounded-xl px-4 data-[state=open]:bg-secondary/20 transition-colors duration-200"
                    >
                      <AccordionTrigger className="py-3 hover:no-underline group">
                        <div className="flex items-center gap-3">
                          <div className="h-7 w-7 rounded-lg bg-coffee/10 flex items-center justify-center group-hover:bg-coffee/20 transition-colors">
                            <Palette className="h-3.5 w-3.5 text-coffee-light" />
                          </div>
                          <div className="text-left">
                            <span className="text-sm font-medium">
                              Design Settings
                            </span>
                            <span className="text-[10px] text-muted-foreground/50 block">
                              Tema, gaya, ornamen, posisi foto
                            </span>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 pt-1">
                        <DesignSettingsSection
                          formData={formData}
                          onChange={handleFieldChange}
                        />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Section 3: Color Settings */}
                    <AccordionItem
                      value="color-settings"
                      className="border border-border/30 rounded-xl px-4 data-[state=open]:bg-secondary/20 transition-colors duration-200"
                    >
                      <AccordionTrigger className="py-3 hover:no-underline group">
                        <div className="flex items-center gap-3">
                          <div className="h-7 w-7 rounded-lg bg-coffee/10 flex items-center justify-center group-hover:bg-coffee/20 transition-colors">
                            <Paintbrush className="h-3.5 w-3.5 text-coffee-light" />
                          </div>
                          <div className="text-left">
                            <span className="text-sm font-medium">
                              Color Settings
                            </span>
                            <span className="text-[10px] text-muted-foreground/50 block">
                              {formData.colors.length > 0
                                ? `${formData.colors.length} color${formData.colors.length > 1 ? "s" : ""} selected`
                                : "Choose your color palette"}
                            </span>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 pt-1">
                        <ColorSettingsSection
                          colors={formData.colors}
                          onChange={handleColorsChange}
                        />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Section 4: Recipe Options (V60 ONLY) */}
                    {activeTab === "v60" && (
                      <AccordionItem
                        value="recipe-options"
                        className="border border-border/30 rounded-xl px-4 data-[state=open]:bg-secondary/20 transition-colors duration-200"
                      >
                        <AccordionTrigger className="py-3 hover:no-underline group">
                          <div className="flex items-center gap-3">
                            <div className="h-7 w-7 rounded-lg bg-coffee/10 flex items-center justify-center group-hover:bg-coffee/20 transition-colors">
                              <Bean className="h-3.5 w-3.5 text-coffee-light" />
                            </div>
                            <div className="text-left">
                              <span className="text-sm font-medium">
                                Recipe Options
                              </span>
                              <span className="text-[10px] text-muted-foreground/50 block">
                                Biji kopi, ice cube, yield
                              </span>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4 pt-1">
                          <RecipeOptionsSection
                            formData={formData}
                            onChange={handleFieldChange}
                          />
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {/* Section 4.5: Additional Info (CUSTOM ONLY) */}
                    {activeTab === "custom" && (
                      <AccordionItem
                        value="additional-info"
                        className="border border-border/30 rounded-xl px-4 data-[state=open]:bg-secondary/20 transition-colors duration-200"
                      >
                        <AccordionTrigger className="py-3 hover:no-underline group">
                          <div className="flex items-center gap-3">
                            <div className="h-7 w-7 rounded-lg bg-coffee/10 flex items-center justify-center group-hover:bg-coffee/20 transition-colors">
                              <FileQuestion className="h-3.5 w-3.5 text-coffee-light" />
                            </div>
                            <div className="text-left">
                              <span className="text-sm font-medium">
                                Additional Info
                              </span>
                              <span className="text-[10px] text-muted-foreground/50 block">
                                {formData.additionalInfo.filter((i) => i.label.trim() || i.value.trim()).length > 0
                                  ? `${formData.additionalInfo.filter((i) => i.label.trim() || i.value.trim()).length} info added`
                                  : "Add dynamic key-value info"}
                              </span>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4 pt-1">
                          <AdditionalInfoSection
                            items={formData.additionalInfo}
                            onChange={handleAdditionalInfoChange}
                          />
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {/* Section 5: Ingredients */}
                    <AccordionItem
                      value="ingredients"
                      className="border border-border/30 rounded-xl px-4 data-[state=open]:bg-secondary/20 transition-colors duration-200"
                    >
                      <AccordionTrigger className="py-3 hover:no-underline group">
                        <div className="flex items-center gap-3">
                          <div className="h-7 w-7 rounded-lg bg-coffee/10 flex items-center justify-center group-hover:bg-coffee/20 transition-colors">
                            <ChefHat className="h-3.5 w-3.5 text-coffee-light" />
                          </div>
                          <div className="text-left">
                            <span className="text-sm font-medium">
                              Ingredients
                            </span>
                            <span className="text-[10px] text-muted-foreground/50 block">
                              {formData.ingredients.filter((i) => i.trim())
                                .length > 0
                                ? `${formData.ingredients.filter((i) => i.trim()).length} ingredient${formData.ingredients.filter((i) => i.trim()).length > 1 ? "s" : ""} added`
                                : "Add your ingredients"}
                            </span>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 pt-1">
                        <DynamicListSection
                          items={formData.ingredients}
                          onChange={handleIngredientsChange}
                          placeholder="Ingredient"
                          addLabel="Add Ingredient"
                          emptyMessage="No ingredients added yet"
                        />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Section 6: Tools */}
                    <AccordionItem
                      value="tools"
                      className="border border-border/30 rounded-xl px-4 data-[state=open]:bg-secondary/20 transition-colors duration-200"
                    >
                      <AccordionTrigger className="py-3 hover:no-underline group">
                        <div className="flex items-center gap-3">
                          <div className="h-7 w-7 rounded-lg bg-coffee/10 flex items-center justify-center group-hover:bg-coffee/20 transition-colors">
                            <Wrench className="h-3.5 w-3.5 text-coffee-light" />
                          </div>
                          <div className="text-left">
                            <span className="text-sm font-medium">Tools</span>
                            <span className="text-[10px] text-muted-foreground/50 block">
                              {formData.tools.filter((t) => t.trim()).length > 0
                                ? `${formData.tools.filter((t) => t.trim()).length} tool${formData.tools.filter((t) => t.trim()).length > 1 ? "s" : ""} added`
                                : "Add brewing tools"}
                            </span>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 pt-1">
                        <DynamicListSection
                          items={formData.tools}
                          onChange={handleToolsChange}
                          placeholder="Tool"
                          addLabel="Add Tool"
                          emptyMessage="No tools added yet"
                        />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Section 7: Directions */}
                    <AccordionItem
                      value="directions"
                      className="border border-border/30 rounded-xl px-4 data-[state=open]:bg-secondary/20 transition-colors duration-200"
                    >
                      <AccordionTrigger className="py-3 hover:no-underline group">
                        <div className="flex items-center gap-3">
                          <div className="h-7 w-7 rounded-lg bg-coffee/10 flex items-center justify-center group-hover:bg-coffee/20 transition-colors">
                            <ListOrdered className="h-3.5 w-3.5 text-coffee-light" />
                          </div>
                          <div className="text-left">
                            <span className="text-sm font-medium">
                              Directions
                            </span>
                            <span className="text-[10px] text-muted-foreground/50 block">
                              {formData.directions.filter((d) => d.trim())
                                .length > 0
                                ? `${formData.directions.filter((d) => d.trim()).length} step${formData.directions.filter((d) => d.trim()).length > 1 ? "s" : ""} added`
                                : "Add brewing steps"}
                            </span>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 pt-1">
                        <DynamicListSection
                          items={formData.directions}
                          onChange={handleDirectionsChange}
                          placeholder="Step"
                          addLabel="Add Step"
                          emptyMessage="No steps added yet"
                        />
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  {/* Action Buttons (Desktop only layout, mobile is fixed at bottom) */}
                  <div className="hidden lg:block mt-5">
                    <Separator className="mb-5 bg-border/30" />
                    <div className="flex flex-row gap-3">
                      <Button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="flex-1 bg-gradient-to-r from-coffee to-coffee-light hover:from-coffee-light hover:to-amber-warm text-white font-semibold h-11 shadow-lg shadow-coffee/20 transition-all duration-300 hover:shadow-coffee-light/30"
                      >
                        {isGenerating ? (
                          <>
                            <div className="h-4 w-4 mr-2 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4 mr-2" />
                            Generate Prompt
                          </>
                        )}
                      </Button>
                      <Button
                        onClick={handleReset}
                        variant="outline"
                        className="border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary/50 h-11 transition-all duration-200"
                      >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Reset Form
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Prompt Preview */}
            <div className="lg:w-5/12 scroll-mt-24" ref={previewRef}>
              <div className="lg:sticky lg:top-[65px]">
                <PromptPreview
                  prompt={generatedPrompt}
                  isGenerating={isGenerating}
                />
              </div>
            </div>
            
          </div>
        </Tabs>
      </div>

      {/* Mobile Sticky Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-lg border-t border-border/50 z-50 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex gap-3 max-w-[1200px] mx-auto">
          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex-1 bg-gradient-to-r from-coffee to-coffee-light hover:from-coffee-light hover:to-amber-warm text-white font-semibold h-12 shadow-lg shadow-coffee/20"
          >
            {isGenerating ? (
              <>
                <div className="h-5 w-5 mr-2 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 mr-2" />
                Generate Prompt
              </>
            )}
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            size="icon"
            className="h-12 w-12 shrink-0 border-border/50 text-muted-foreground"
          >
            <RotateCcw className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/30 lg:mt-8 pb-24 lg:pb-0">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
            <p className="text-[12px] font-medium text-muted-foreground/80">
              Created by : Christan
            </p>
            <span className="hidden sm:inline text-border/50">•</span>
            <p className="text-[11px] text-muted-foreground/40">
              Coffee Poster Prompt Builder — Generate prompts, not images.
            </p>
          </div>
          <p className="text-[10px] text-muted-foreground/30">
            No AI APIs • No Backend • Local State Only
          </p>
        </div>
      </footer>
    </main>
  );
}
