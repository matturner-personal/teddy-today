export interface MemoryEntry {
  id: string;
  date: string;
  childName: string;
  childAgeSummary: string;
  prompt: string;
  response: string;
  excerpt: string;
  createdAt: string;
  updatedAt: string;
}

export interface SaveMemoryInput {
  date: string;
  childName: string;
  childAgeSummary: string;
  prompt: string;
  response: string;
}
