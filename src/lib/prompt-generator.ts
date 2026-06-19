import { FormData } from "./types";

export function generatePrompt(data: FormData): string {
  const colorList = data.colors.length > 0 ? data.colors.join(", ") : "Navy Blue, Black";
  const ingredientsList = data.ingredients
    .filter((i) => i.trim() !== "")
    .map((i) => i.replace("{bijiKopi}", data.bijiKopi))
    .map((i, idx) => `${idx + 1}. ${i}`)
    .join("\n");
  const toolsList = data.tools
    .filter((t) => t.trim() !== "")
    .map((t, idx) => `${idx + 1}. ${t}`)
    .join("\n");
  const directionsList = data.directions
    .filter((d) => d.trim() !== "")
    .map((d, idx) => `${idx + 1}. ${d}`)
    .join("\n");

  const prompt = `Create a professional coffee poster design with the following specifications:

===== POSTER INFORMATION =====
Nama Minuman: ${data.namaMinuman || "[Nama Minuman]"}
Sub Judul: ${data.subJudul || "[Sub Judul]"}
Beverage Duplication By: ${data.beverageDuplicationBy || "[Beverage Duplication By]"}
Recipe & Tutor By: ${data.recipeTutorBy || "[Recipe & Tutor By]"}
Footer Kecil: ${data.footerKecil || "[Footer Kecil]"}
Footer Besar: ${data.footerBesar || "[Footer Besar]"}

===== DESIGN SETTINGS =====
Tema Desain: ${data.temaDesain}
Gaya Desain: ${data.gayaDesain}
Tingkat Ornamen: ${data.tingkatOrnamen}
Posisi Foto: ${data.posisiFoto}

===== COLOR PALETTE =====
Warna: ${colorList}

Use these colors as the primary color palette for the poster design. Apply them harmoniously across the background, text, accents, and decorative elements.

===== COFFEE DETAILS =====
Biji Kopi: ${data.bijiKopi}
Ice Cube Method: ${data.iceCubeMethod}
Jumlah Ice Cube: ${data.jumlahIceCube || "[Jumlah Ice Cube]"}
Yield: ${data.yield || "[Yield]"}

===== INGREDIENTS =====
${ingredientsList || "1. [Ingredient 1]\n2. [Ingredient 2]"}

===== TOOLS =====
${toolsList || "1. [Tool 1]\n2. [Tool 2]"}

===== DIRECTIONS =====
${directionsList || "1. [Step 1]\n2. [Step 2]"}

===== DESIGN INSTRUCTIONS =====
- Create a visually stunning ${data.temaDesain.toLowerCase()} themed coffee poster
- Use ${data.gayaDesain.toLowerCase()} style layout and typography
- Apply ${data.tingkatOrnamen.toLowerCase()} level of ornamental decoration
- Position the main beverage photo on the ${data.posisiFoto.toLowerCase()} side of the poster
- Include all recipe details (ingredients, tools, directions) in an organized and readable format
- Make the poster look professional and ready for print or digital display
- The design should be high-resolution, A4 or similar poster format
- Use elegant typography that matches the ${data.temaDesain.toLowerCase()} theme
- Include decorative coffee-related elements and icons where appropriate
- Ensure all text is legible and properly hierarchized
- The poster should showcase the beverage name "${data.namaMinuman || "[Nama Minuman]"}" prominently
- Include the subtitle "${data.subJudul || "[Sub Judul]"}" in a complementary style
- Credit "${data.beverageDuplicationBy || "[Beverage Duplication By]"}" for beverage duplication
- Credit "${data.recipeTutorBy || "[Recipe & Tutor By]"}" for recipe and tutorial
- Add "${data.footerKecil || "[Footer Kecil]"}" as small footer text
- Add "${data.footerBesar || "[Footer Besar]"}" as large footer text

NOTE: The user will upload their own beverage photo. Please create the poster layout with a clear placeholder area for the photo positioned on the ${data.posisiFoto.toLowerCase()} side.`;

  return prompt;
}

export function validateForm(data: FormData): string[] {
  const errors: string[] = [];

  if (!data.namaMinuman.trim()) {
    errors.push("Nama Minuman wajib diisi");
  }

  if (!data.subJudul.trim()) {
    errors.push("Sub Judul wajib diisi");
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
