export interface FormData {
  productName: string;
  keywords?: string;
  campaignType: 'ads' | 'roteiros' | 'emails' | 'headlines';
  
  // Ads specific fields
  targetAudience?: string;
  mainBenefit?: string;
  channel?: string;
  adObjective?: string;
  budget?: string;
  painPoint?: string;
  
  // Email specific fields
  emailObjective?: 'nutrir' | 'vender' | 'lancar';
  emailTone?: 'urgente' | 'consultivo';
  relationshipStage?: string;
  emailType?: string;
  emailSequence?: string;
  
  // Roteiro specific fields
  videoDuration?: string;
  videoStyle?: 'direto' | 'storytelling';
  videoObjective?: string;
  targetPlatform?: string;
  videoHook?: string;
  
  // Headlines specific fields
  productBenefit?: string;
  ctaStyle?: string;
  headlineType?: string;
  urgencyLevel?: string;
  targetAction?: string;
}

export interface GeneratedCopy {
  headlines: string[];
  descriptions: string[];
  emails: {
    subject: string;
    body: string;
  }[];
  ads: string[];
  ctas: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'pro' | 'enterprise';
  copiesGenerated: number;
  maxCopies: number;
}

export interface CopyHistory {
  id: string;
  formData: FormData;
  generatedCopy: GeneratedCopy;
  createdAt: Date;
  optimized?: boolean;
}