export type ThemeMode = "preset" | "custom";

export interface AdditionalInfo {
  label: string;
  value: string;
}

export interface FormData {
  namaMinuman: string;
  subJudul: string;
  beverageDuplicationBy: string;
  recipeTutorBy: string;
  footerKecil: string;
  footerBesar: string;
  
  themeMode: ThemeMode;
  temaDesain: string;
  customTemaDesain: string;
  gayaDesain: string;
  customGayaDesain: string;
  tingkatOrnamen: string;
  posisiFoto: string;
  jumlahFoto: string;
  
  colors: string[];
  
  // V60 Specific
  bijiKopi: string;
  iceCubeMethod: string;
  jumlahIceCube: string;
  yield: string;
  
  // Custom Poster Specific
  additionalInfo: AdditionalInfo[];
  
  // Shared lists
  ingredients: string[];
  tools: string[];
  directions: string[];
}

export const defaultV60FormData: FormData = {
  namaMinuman: "",
  subJudul: "",
  beverageDuplicationBy: "",
  recipeTutorBy: "",
  footerKecil: "",
  footerBesar: "",
  themeMode: "preset",
  temaDesain: "Modern Coffee",
  customTemaDesain: "",
  gayaDesain: "Coffee Academy",
  customGayaDesain: "",
  tingkatOrnamen: "Sedang",
  posisiFoto: "Kiri",
  jumlahFoto: "Single Image",
  colors: [],
  bijiKopi: "Garden Strawberry",
  iceCubeMethod: "All In Serving Glass",
  jumlahIceCube: "",
  yield: "",
  additionalInfo: [],
  ingredients: [
    "15gr Arabica Coffee Beans - {bijiKopi} from Semekar roastery",
    "200ml Water",
    "Ice Cubes 80-100gr",
  ],
  tools: [
    "V60 Dripper",
    "V60 Paper Filter",
    "Server",
    "Gooseneck Kettle",
    "Scale",
    "Timer",
    "Grinder",
    "Serving Glass",
  ],
  directions: [
    "Heat water to 92-94°C",
    "Weigh the coffee beans in a measuring cup with a 15-gram dose",
    "Grind the coffee beans to a fine to medium grind",
    "Place the serving glass on the scale",
    "Position the dripper over the serving glass",
    "Pour the hot water in 3 stages: I. Total 30ml in 30 seconds, II. Total 100ml in 1 minute 10 seconds, III. Total 225ml in 2 minutes 15 seconds",
  ],
};

export const defaultCustomFormData: FormData = {
  namaMinuman: "",
  subJudul: "",
  beverageDuplicationBy: "",
  recipeTutorBy: "",
  footerKecil: "",
  footerBesar: "",
  themeMode: "preset",
  temaDesain: "Modern Coffee",
  customTemaDesain: "",
  gayaDesain: "Coffee Academy",
  customGayaDesain: "",
  tingkatOrnamen: "Sedang",
  posisiFoto: "Kiri",
  jumlahFoto: "Single Image",
  colors: [],
  bijiKopi: "",
  iceCubeMethod: "",
  jumlahIceCube: "",
  yield: "",
  additionalInfo: [{ label: "", value: "" }],
  ingredients: [""],
  tools: [""],
  directions: [""],
};

export const TEMA_DESAIN_OPTIONS = [
  "Modern Coffee",
  "Vintage Coffee",
  "Luxury Coffee",
  "Coffee Academy",
  "Coffee Workshop",
  "Minimalist Coffee",
  "Retro Coffee",
  "Tropical Coffee",
  "Floral Coffee",
  "Cafe Style",
  "Editorial Coffee",
  "Magazine Coffee",
];

export const GAYA_DESAIN_OPTIONS = [
  "Coffee Academy",
  "Magazine",
  "Editorial",
  "Premium Cafe",
  "Infographic",
  "Workshop Guide",
];

export const TINGKAT_ORNAMEN_OPTIONS = ["Minimal", "Sedang", "Ramai"];

export const POSISI_FOTO_OPTIONS = ["Kiri", "Kanan", "Atas", "Bawah", "Tengah"];

export const JUMLAH_FOTO_OPTIONS = ["Single Image", "Multiple Images"];

export const BIJI_KOPI_OPTIONS = ["Garden Strawberry", "Prestige Berry"];

export const ICE_CUBE_METHOD_OPTIONS = [
  "All In Serving Glass",
  "All In Serving Kettle",
  "50:50 Method",
];

export const PRESET_COLORS = [
  // Dark / Deep
  { name: "Navy Blue", value: "#1a365d" },
  { name: "Black", value: "#1a1a1a" },
  { name: "Deep Red", value: "#7f1d1d" },
  { name: "Forest Green", value: "#14532d" },
  { name: "Burgundy", value: "#5b1a3a" },
  { name: "Dark Brown", value: "#3e2723" },
  { name: "Charcoal", value: "#374151" },
  { name: "Midnight Purple", value: "#2e1065" },
  
  // Bright / Vibrant
  { name: "Sky Blue", value: "#38bdf8" },
  { name: "Coral", value: "#ff7f50" },
  { name: "Sunny Yellow", value: "#facc15" },
  { name: "Mint Green", value: "#34d399" },
  { name: "Bright Pink", value: "#f472b6" },
  { name: "Peach", value: "#ffdab9" },
  { name: "Lavender", value: "#a78bfa" },
  { name: "Orange", value: "#fb923c" },

  // Earth / Neutral
  { name: "Teal", value: "#115e59" },
  { name: "Gold", value: "#854d0e" },
  { name: "Cream", value: "#fef3c7" },
  { name: "White", value: "#f5f5f5" },
  { name: "Slate", value: "#475569" },
  { name: "Espresso", value: "#2c1810" },
  { name: "Mocha", value: "#5c3d2e" },
  { name: "Caramel", value: "#b8860b" },
];
