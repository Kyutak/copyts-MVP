import { FormData } from '../../src/types';

export interface ValidationError {
  field: string;
  message: string;
}

export class ValidationException extends Error {
  public errors: ValidationError[];

  constructor(errors: ValidationError[]) {
    super('Validation failed');
    this.errors = errors;
    this.name = 'ValidationException';
  }
}

// Regex patterns
const PRODUCT_NAME_PATTERN = /^[a-zA-ZÀ-ÿ0-9\s\-_.,!?()]{3,100}$/;
const KEYWORDS_PATTERN = /^[a-zA-ZÀ-ÿ0-9\s\-_.,]{3,200}$/;
const TEXT_FIELD_PATTERN = /^[a-zA-ZÀ-ÿ0-9\s\-_.,!?()]{2,500}$/;

// Valid campaign types
const VALID_CAMPAIGN_TYPES = ['ads', 'roteiros', 'emails', 'headlines'] as const;

// Valid enum values for different fields
const VALID_EMAIL_OBJECTIVES = ['nutrir', 'vender', 'lancar'];
const VALID_EMAIL_TONES = ['urgente', 'consultivo'];
const VALID_VIDEO_STYLES = ['direto', 'storytelling'];
const VALID_CTA_STYLES = ['urgente', 'consultivo', 'beneficio', 'acao'];

export const validateCampaignData = (data: any): FormData => {
  const errors: ValidationError[] = [];

  // Validate product name
  if (!data.productName || typeof data.productName !== 'string') {
    errors.push({ field: 'productName', message: 'Nome do produto é obrigatório' });
  } else if (!PRODUCT_NAME_PATTERN.test(data.productName.trim())) {
    errors.push({ 
      field: 'productName', 
      message: 'Nome do produto deve ter entre 3-100 caracteres e conter apenas letras, números e pontuação básica' 
    });
  } else if (data.productName.trim().split(/\s+/).length < 2) {
    errors.push({ 
      field: 'productName', 
      message: 'Nome do produto deve conter pelo menos 2 palavras' 
    });
  }

  // Validate keywords
  if (data.keywords && typeof data.keywords === 'string') {
    if (!KEYWORDS_PATTERN.test(data.keywords.trim())) {
      errors.push({ 
        field: 'keywords', 
        message: 'Palavras-chave devem ter entre 3-200 caracteres e conter apenas letras, números e pontuação básica' 
      });
    } else if (data.keywords.trim().split(/\s+/).length < 2) {
      errors.push({ 
        field: 'keywords', 
        message: 'Palavras-chave devem conter pelo menos 2 palavras' 
      });
    }
  }

  // Validate campaign type
  if (!data.campaignType || !VALID_CAMPAIGN_TYPES.includes(data.campaignType)) {
    errors.push({ 
      field: 'campaignType', 
      message: 'Tipo de campanha inválido' 
    });
  }

  // Campaign-specific validations
  if (data.campaignType === 'ads') {
    validateAdsFields(data, errors);
  } else if (data.campaignType === 'emails') {
    validateEmailFields(data, errors);
  } else if (data.campaignType === 'roteiros') {
    validateRoteirosFields(data, errors);
  } else if (data.campaignType === 'headlines') {
    validateHeadlinesFields(data, errors);
  }

  if (errors.length > 0) {
    throw new ValidationException(errors);
  }

  return data as FormData;
};

const validateTextField = (
  value: any, 
  fieldName: string, 
  displayName: string, 
  errors: ValidationError[], 
  required: boolean = true,
  minWords: number = 2
) => {
  if (!value || typeof value !== 'string') {
    if (required) {
      errors.push({ field: fieldName, message: `${displayName} é obrigatório` });
    }
    return;
  }

  if (!TEXT_FIELD_PATTERN.test(value.trim())) {
    errors.push({ 
      field: fieldName, 
      message: `${displayName} deve conter apenas caracteres válidos` 
    });
  } else if (value.trim().split(/\s+/).length < minWords) {
    errors.push({ 
      field: fieldName, 
      message: `${displayName} deve conter pelo menos ${minWords} palavra${minWords > 1 ? 's' : ''}` 
    });
  }
};

const validateAdsFields = (data: any, errors: ValidationError[]) => {
  validateTextField(data.targetAudience, 'targetAudience', 'Público-alvo', errors);
  validateTextField(data.mainBenefit, 'mainBenefit', 'Benefício principal', errors);
  validateTextField(data.painPoint, 'painPoint', 'Dor do cliente', errors, true, 3);

  // Validate select fields
  const validChannels = ['facebook', 'instagram', 'google', 'linkedin', 'youtube', 'tiktok'];
  if (data.channel && !validChannels.includes(data.channel)) {
    errors.push({ field: 'channel', message: 'Canal de veiculação inválido' });
  }

  const validObjectives = ['awareness', 'consideration', 'conversion', 'retention'];
  if (data.adObjective && !validObjectives.includes(data.adObjective)) {
    errors.push({ field: 'adObjective', message: 'Objetivo do anúncio inválido' });
  }
};

const validateEmailFields = (data: any, errors: ValidationError[]) => {
  if (data.emailObjective && !VALID_EMAIL_OBJECTIVES.includes(data.emailObjective)) {
    errors.push({ field: 'emailObjective', message: 'Objetivo do email inválido' });
  }

  if (data.emailTone && !VALID_EMAIL_TONES.includes(data.emailTone)) {
    errors.push({ field: 'emailTone', message: 'Tom do email inválido' });
  }

  const validStages = ['cold', 'warm', 'hot', 'customer'];
  if (data.relationshipStage && !validStages.includes(data.relationshipStage)) {
    errors.push({ field: 'relationshipStage', message: 'Estágio do relacionamento inválido' });
  }

  const validTypes = ['welcome', 'educational', 'promotional', 'newsletter', 'followup'];
  if (data.emailType && !validTypes.includes(data.emailType)) {
    errors.push({ field: 'emailType', message: 'Tipo de email inválido' });
  }
};

const validateRoteirosFields = (data: any, errors: ValidationError[]) => {
  const validDurations = ['30s', '1min', '3min', '5min', '10min', '20min'];
  if (data.videoDuration && !validDurations.includes(data.videoDuration)) {
    errors.push({ field: 'videoDuration', message: 'Duração do vídeo inválida' });
  }

  if (data.videoStyle && !VALID_VIDEO_STYLES.includes(data.videoStyle)) {
    errors.push({ field: 'videoStyle', message: 'Estilo do vídeo inválido' });
  }

  const validObjectives = ['awareness', 'education', 'conversion', 'retention'];
  if (data.videoObjective && !validObjectives.includes(data.videoObjective)) {
    errors.push({ field: 'videoObjective', message: 'Objetivo do vídeo inválido' });
  }

  const validPlatforms = ['youtube', 'instagram', 'tiktok', 'facebook', 'linkedin', 'website'];
  if (data.targetPlatform && !validPlatforms.includes(data.targetPlatform)) {
    errors.push({ field: 'targetPlatform', message: 'Plataforma inválida' });
  }

  // Video hook is optional but if provided, validate it
  if (data.videoHook) {
    validateTextField(data.videoHook, 'videoHook', 'Gancho do vídeo', errors, false, 3);
  }
};

const validateHeadlinesFields = (data: any, errors: ValidationError[]) => {
  validateTextField(data.productBenefit, 'productBenefit', 'Benefício do produto', errors);

  if (data.ctaStyle && !VALID_CTA_STYLES.includes(data.ctaStyle)) {
    errors.push({ field: 'ctaStyle', message: 'Estilo do CTA inválido' });
  }

  const validHeadlineTypes = ['question', 'benefit', 'curiosity', 'urgency', 'social-proof'];
  if (data.headlineType && !validHeadlineTypes.includes(data.headlineType)) {
    errors.push({ field: 'headlineType', message: 'Tipo de headline inválido' });
  }

  const validUrgencyLevels = ['low', 'medium', 'high', 'extreme'];
  if (data.urgencyLevel && !validUrgencyLevels.includes(data.urgencyLevel)) {
    errors.push({ field: 'urgencyLevel', message: 'Nível de urgência inválido' });
  }

  const validActions = ['click', 'buy', 'signup', 'download', 'contact'];
  if (data.targetAction && !validActions.includes(data.targetAction)) {
    errors.push({ field: 'targetAction', message: 'Ação desejada inválida' });
  }
};

export const validateUpdateData = (data: any): Partial<FormData> => {
  // For updates, we allow partial data but still validate what's provided
  const errors: ValidationError[] = [];

  if (data.productName !== undefined) {
    if (!data.productName || typeof data.productName !== 'string') {
      errors.push({ field: 'productName', message: 'Nome do produto é obrigatório' });
    } else if (!PRODUCT_NAME_PATTERN.test(data.productName.trim())) {
      errors.push({ 
        field: 'productName', 
        message: 'Nome do produto deve ter entre 3-100 caracteres e conter apenas letras, números e pontuação básica' 
      });
    }
  }

  if (data.campaignType !== undefined && !VALID_CAMPAIGN_TYPES.includes(data.campaignType)) {
    errors.push({ 
      field: 'campaignType', 
      message: 'Tipo de campanha inválido' 
    });
  }

  if (errors.length > 0) {
    throw new ValidationException(errors);
  }

  return data;
};