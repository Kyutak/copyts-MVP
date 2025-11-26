import { VercelRequest, VercelResponse } from '@vercel/node';
import { authenticateUser, AuthenticatedRequest } from './middleware/auth';
import { validateCampaignData, validateUpdateData, ValidationException } from './utils/validation';
import { CampaignService } from './services/campaignService';

export default async function handler(req: AuthenticatedRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Authenticate user for all requests
  const isAuthenticated = await authenticateUser(req, res);
  if (!isAuthenticated) {
    return; // Response already sent by authenticateUser
  }

  const userId = req.user!.id;

  try {
    switch (req.method) {
      case 'GET':
        return await handleGetCampaigns(req, res, userId);
      case 'POST':
        return await handleCreateCampaign(req, res, userId);
      case 'PUT':
        return await handleUpdateCampaign(req, res, userId);
      case 'DELETE':
        return await handleDeleteCampaign(req, res, userId);
      default:
        return res.status(405).json({ 
          error: 'Method not allowed',
          code: 'METHOD_NOT_ALLOWED'
        });
    }
  } catch (error) {
    console.error('API Error:', error);
    
    if (error instanceof ValidationException) {
      return res.status(400).json({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: error.errors
      });
    }

    return res.status(500).json({
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
}

async function handleGetCampaigns(req: AuthenticatedRequest, res: VercelResponse, userId: string) {
  const { id } = req.query;

  if (id && typeof id === 'string') {
    // Get specific campaign
    const campaign = await CampaignService.getCampaignById(id, userId);
    
    if (!campaign) {
      return res.status(404).json({
        error: 'Campaign not found',
        code: 'CAMPAIGN_NOT_FOUND'
      });
    }

    return res.status(200).json({
      success: true,
      data: campaign
    });
  } else {
    // Get all campaigns for user
    const campaigns = await CampaignService.getCampaignsByUserId(userId);
    
    return res.status(200).json({
      success: true,
      data: campaigns,
      count: campaigns.length
    });
  }
}

async function handleCreateCampaign(req: AuthenticatedRequest, res: VercelResponse, userId: string) {
  const validatedData = validateCampaignData(req.body);
  
  const campaign = await CampaignService.createCampaign({
    formData: validatedData,
    userId
  });

  return res.status(201).json({
    success: true,
    data: campaign,
    message: 'Campaign created successfully'
  });
}

async function handleUpdateCampaign(req: AuthenticatedRequest, res: VercelResponse, userId: string) {
  const { id } = req.query;

  if (!id || typeof id !== 'string') {
    return res.status(400).json({
      error: 'Campaign ID is required',
      code: 'MISSING_CAMPAIGN_ID'
    });
  }

  const validatedData = validateUpdateData(req.body);
  
  const campaign = await CampaignService.updateCampaign({
    formData: validatedData,
    userId,
    campaignId: id
  });

  return res.status(200).json({
    success: true,
    data: campaign,
    message: 'Campaign updated successfully'
  });
}

async function handleDeleteCampaign(req: AuthenticatedRequest, res: VercelResponse, userId: string) {
  const { id } = req.query;

  if (!id || typeof id !== 'string') {
    return res.status(400).json({
      error: 'Campaign ID is required',
      code: 'MISSING_CAMPAIGN_ID'
    });
  }

  await CampaignService.deleteCampaign(id, userId);

  return res.status(200).json({
    success: true,
    message: 'Campaign deleted successfully'
  });
}