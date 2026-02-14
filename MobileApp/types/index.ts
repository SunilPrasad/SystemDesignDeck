export interface Concept {
  id: string;
  title: string;
  summary: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  imageUrl: string;
  details: string;
}
