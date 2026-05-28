export interface Mineral {
  id: number;
  dexCode: string;
  label: string;
  name: string;
  formula?: string;
  group?: string;
  crystalSystem?: string;
  hardness?: string;
  luster?: string;
  color?: string;
  streak?: string;
  density?: string;
  miningImportance?: string;
  economicElement?: string;
  depositType?: string;
  associatedMinerals?: string[];
  technicalNote?: string;
  tags?: string[];
  imageUrl?: string;
  discovered?: boolean;
  createdAt?: string;
  updatedAt?: string;
}