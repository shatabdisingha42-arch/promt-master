
export interface PromptRequest {
  description: string;
  techStack: string;
  complexity: 'MVP' | 'Standard' | 'Enterprise';
  uiStyle: string;
}

export interface GeneratedPrompt {
  title: string;
  fullPrompt: string;
  metadata: {
    suggestedModel: string;
    estimatedTokens: number;
    keyFeatures: string[];
  };
}

export interface SavedPrompt extends GeneratedPrompt {
  id: string;
  timestamp: number;
}

export interface Preset {
  id: string;
  name: string;
  description: string;
  icon: string;
}
