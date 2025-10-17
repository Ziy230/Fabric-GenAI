
export interface FabricAnalysis {
  fabricType: string;
  texture: string;
  dominantColors: string[];
  suitability: string;
}

export interface GeneratedPattern {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
}
