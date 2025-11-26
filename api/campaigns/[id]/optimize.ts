/*import { VercelRequest, VercelResponse } from '@vercel/node';
import { authenticateUser, AuthenticatedRequest } from '../../middleware/auth';
import { CampaignService } from '../../services/campaignService';

export default async function handler(req: AuthenticatedRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ 
      error: 'Method not allowed',
      code: 'METHOD_NOT_ALLOWED'
    });
  }

  // Authenticate user
  const isAuthenticated = await authenticateUser(req, res);
  if (!isAuthenticated) {
    return; // Response already sent by authenticateUser
  }

  const userId = req.user!.id;
  const { id } = req.query;

  if (!id || typeof id !== 'string') {
    return res.status(400).json({
      error: 'Campaign ID is required',
      code: 'MISSING_CAMPAIGN_ID'
    });
  }

  try {
    const optimizedCampaign = await CampaignService.optimizeCampaign(id, userId);

    return res.status(200).json({
      success: true,
      data: optimizedCampaign,
      message: 'Campaign optimized successfully'
    });
  } catch (error) {
    console.error('Optimization Error:', error);
    
    if (error instanceof Error && error.message === 'Campaign not found or access denied') {
      return res.status(404).json({
        error: 'Campaign not found',
        code: 'CAMPAIGN_NOT_FOUND'
      });
    }

    return res.status(500).json({
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
}