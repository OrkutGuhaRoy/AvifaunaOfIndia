export interface Bird {
  id: string;
  name: string;
  scientificName: string;
  shortDescription: string;
  habitat: string;
  conservationStatus: string;
  description: string;
  modelPath: string;
  thumbnail: string | null;
  audioPath?: string;
}
