import { FormData } from "./types";

export function generatePrompt(data: FormData, tab: "v60" | "custom"): string {
  const colorList = data.colors.length > 0 ? data.colors.join(", ") : "Navy Blue, Black";
  
  // Choose theme and style based on mode
  const activeTema = data.themeMode === "custom" && data.customTemaDesain.trim() !== "" 
    ? data.customTemaDesain 
    : data.temaDesain;
    
  const activeGaya = data.themeMode === "custom" && data.customGayaDesain.trim() !== "" 
    ? data.customGayaDesain 
    : data.gayaDesain;

  const ingredientsList = data.ingredients
    .filter((i) => i.trim() !== "")
    .map((i) => `* ${i.replace("{bijiKopi}", data.bijiKopi || "[BIJI KOPI]")}`)
    .join("\n");
    
  const toolsList = data.tools
    .filter((t) => t.trim() !== "")
    .map((t) => `* ${t}`)
    .join("\n");
    
  const directionsList = data.directions
    .filter((d) => d.trim() !== "")
    .map((d) => {
      // User requested checkmarks in directions
      if (d.startsWith("✓") || d.startsWith("I.") || d.startsWith("II.") || d.startsWith("III.")) {
        return d; // Keep exactly as typed
      }
      return `✓ ${d}`;
    })
    .join("\n");

  let infoBlock = "";
  if (tab === "v60") {
    infoBlock = `BIJI KOPI:
${data.bijiKopi || "[Biji Kopi]"}

ICE CUBE METHOD:
${data.iceCubeMethod || "[Ice Cube Method]"}

JUMLAH ICE CUBE:
${data.jumlahIceCube || "[Jumlah Ice Cube]"}

YIELD:
${data.yield || "[Yield]"}
`;
  } else {
    if (data.additionalInfo.length > 0 && data.additionalInfo.some(info => info.label.trim() !== "")) {
      infoBlock = data.additionalInfo
        .filter(info => info.label.trim() !== "")
        .map(info => `${info.label.toUpperCase()}:\n${info.value || `[${info.label}]`}`)
        .join("\n\n") + "\n";
    }
  }

  // --- BUILD INSTRUCTIONS BLOCK ---
  let instructionsBlock = `Use the uploaded image(s) as the ONLY product source.

The uploaded image(s) defines the product.

The uploaded image(s) must remain the primary visual object.

PRODUCT PRESERVATION RULE

Preserve all visible beverage objects exactly as uploaded.

Preserve all visible coffee equipment exactly as uploaded.

Do not recreate the product.

Do not redesign the product.

Do not replace the product.

Do not remove any beverage-related object.

Do not add any beverage-related object.

Do not add coffee beans.

Do not add fruits.

Do not add flowers.

Do not add latte art.

Do not add whipped cream.

Do not add toppings.

Do not add additional cups.

Do not add additional glasses.

Do not add additional saucers.

Do not add additional drippers.

Do not add additional servers.

Do not add additional kettles.

Do not change the shape of any visible object.

Do not change the color of any visible object.

Do not change the material of any visible object.

The product itself must remain visually identical to the uploaded image(s).

PHOTO TREATMENT RULE

The presentation style of the uploaded image(s) must automatically adapt to the selected TEMA DESAIN.

Choose the most suitable photo treatment that best matches the selected theme.

The AI may use any professional photo treatment technique including but not limited to:

* Premium Cutout
* Soft Fade Cutout
* Editorial Frame
* Magazine Composition
* Vintage Frame
* Premium Editorial Placement

or any other photo treatment that better supports the selected theme.

The selected theme has higher priority than any predefined photo treatment style.

Determine the most suitable photo treatment automatically based on:

* TEMA DESAIN
* GAYA DESAIN
* TINGKAT ORNAMEN
* WARNA DOMINAN

while preserving all original beverage objects.

Photo treatment may affect:

* Background removal
* Background replacement
* Fade effects
* Shadows
* Framing style
* Layout placement
* Layer overlap
* Visual integration with the poster

The goal is to create the most visually cohesive poster while preserving the original product.

Photo treatment must never alter the product itself.

THEME INTEGRATION RULE

Theme elements may only appear in:

* Background
* Decorative graphics
* Shapes
* Borders
* Textures
* Icons
* Typography
* Color palette
* Visual accents

Theme elements must never be added onto the beverage or coffee equipment.

The selected theme may influence the poster design but must never alter the uploaded product.`;

  if (data.jumlahFoto === "Multiple Images") {
    instructionsBlock += `\n\nMULTIPLE IMAGES RULE

The user has uploaded multiple product images.

All uploaded images must be included in the poster design.

Each individual image must automatically adapt its presentation style to the selected TEMA DESAIN.

Determine the most suitable layout and photo treatment for each image (e.g., polaroid style, premium cutout, overlapping editorial frames, etc.) that best fits the selected theme and creates a cohesive composition.`;
  }

  if (tab === "v60") {
    instructionsBlock += `\n\nINGREDIENT RULE

Replace:

{BIJI KOPI}

with the value entered in:

BIJI KOPI

Examples:

If BIJI KOPI = Prestige Berry

Display:

15gr Arabica Coffee Beans - Prestige Berry from Semekar Roastery

If BIJI KOPI = Garden Strawberry

Display:

15gr Arabica Coffee Beans - Garden Strawberry from Semekar Roastery

Do not display placeholders.

Always display the final resolved ingredient text.

ADDITIONAL INFORMATION RULE

If ICE CUBE METHOD = All In Serving Glass

Display:

ICE CUBE METHOD:
${data.jumlahIceCube || "[JUMLAH ICE CUBE]"}
(All In Serving Glass)

If ICE CUBE METHOD = All In Serving Kettle

Display:

ICE CUBE METHOD:
${data.jumlahIceCube || "[JUMLAH ICE CUBE]"}
(All In Serving Kettle)

If ICE CUBE METHOD = 50:50 Method

Display:

ICE CUBE METHOD:
${data.jumlahIceCube || "[JUMLAH ICE CUBE]"}
(50% in Serving Glass + 50% in Serving Kettle)

Display:

YIELD:
${data.yield || "[YIELD]"}`;
  }

  instructionsBlock += `\n\nDESIGN RULES

The visual style must ONLY follow:

* TEMA DESAIN
* GAYA DESAIN
* TINGKAT ORNAMEN
* WARNA DOMINAN

Never determine visual style from:

* NAMA MINUMAN
* SUB JUDUL
* INGREDIENTS
* TOOLS
* DIRECTIONS

Use POSISI FOTO exactly as specified.

Automatically determine the most suitable photo treatment based on:

* TEMA DESAIN
* GAYA DESAIN
* TINGKAT ORNAMEN
* WARNA DOMINAN

while preserving all original beverage objects.

The selected theme has higher priority than any predefined photo treatment style.

Create sections:

* Main Title
* Subtitle
* Credits
* Ingredients
* Tools
* Directions
* Additional Information
* Footer

A4 Vertical

2480 × 3508 px

Premium Coffee Academy Poster

Print Ready

No Watermark

Ultra Detailed`;

  // --- BUILD FINAL PROMPT STRING ---
  const prompt = `##################################################
UBAH BAGIAN INI SAJA
##################################################

NAMA MINUMAN:
${data.namaMinuman || "[Nama Minuman]"}

TEMA DESAIN:
${activeTema}

GAYA DESAIN:
${activeGaya}

TINGKAT ORNAMEN:
${data.tingkatOrnamen}

JUMLAH FOTO:
${data.jumlahFoto || "Single Image"}

POSISI FOTO:
${data.posisiFoto}

WARNA DOMINAN:
${colorList}

SUB JUDUL:
${data.subJudul || "[Sub Judul]"}

BEVERAGE DUPLICATION BY:
${data.beverageDuplicationBy || "[Beverage Duplication By]"}

RECIPE & TUTOR BY:
${data.recipeTutorBy || "[Recipe & Tutor By]"}

${infoBlock}
INGREDIENTS:
${ingredientsList}

TOOLS:
${toolsList}

DIRECTIONS:
${directionsList}

FOOTER KECIL:
${data.footerKecil || "[Footer Kecil]"}

FOOTER BESAR:
${data.footerBesar || "[Footer Besar]"}

##################################################
INSTRUKSI GENERATE POSTER
##################################################

${instructionsBlock}`;

  return prompt;
}

export function validateForm(data: FormData, tab: "v60" | "custom"): string[] {
  const errors: string[] = [];

  if (!data.namaMinuman.trim()) {
    errors.push("Nama Minuman wajib diisi");
  }

  if (!data.subJudul.trim()) {
    errors.push("Sub Judul wajib diisi");
  }
  
  if (data.themeMode === "custom") {
    if (!data.customTemaDesain.trim()) errors.push("Custom Tema Desain wajib diisi");
    if (!data.customGayaDesain.trim()) errors.push("Custom Gaya Desain wajib diisi");
  }

  if (data.colors.length === 0) {
    errors.push("Pilih minimal satu warna");
  }

  const validIngredients = data.ingredients.filter((i) => i.trim() !== "");
  if (validIngredients.length === 0) {
    errors.push("Tambahkan minimal satu ingredient");
  }

  const validTools = data.tools.filter((t) => t.trim() !== "");
  if (validTools.length === 0) {
    errors.push("Tambahkan minimal satu tool");
  }

  const validDirections = data.directions.filter((d) => d.trim() !== "");
  if (validDirections.length === 0) {
    errors.push("Tambahkan minimal satu direction/step");
  }

  return errors;
}
