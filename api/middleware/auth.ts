import { VercelRequest, VercelResponse } from '@vercel/node';
import { createUserClient } from '../db/supabase';

export interface AuthenticatedRequest extends VercelRequest {
  user?: {
    id: string;
    email?: string;
  };
}

export const authenticateUser = async (
  req: AuthenticatedRequest,
  res: VercelResponse
): Promise<boolean> => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ 
        error: 'Missing or invalid authorization header',
        code: 'UNAUTHORIZED'
      });
      return false;
    }

    const token = authHeader.split(' ')[1];
    
    if (!token) {
      res.status(401).json({ 
        error: 'Missing access token',
        code: 'UNAUTHORIZED'
      });
      return false;
    }

    // Create user client with the provided token
    const userClient = createUserClient(token);
    
    // Verify the token and get user info
    const { data: { user }, error } = await userClient.auth.getUser();

    if (error || !user) {
      res.status(401).json({ 
        error: 'Invalid or expired token',
        code: 'UNAUTHORIZED'
      });
      return false;
    }

    // Attach user info to request
    req.user = {
      id: user.id,
      email: user.email
    };

    return true;
  } catch (error) {
    console.error('Authentication error:', error);
    res.status(500).json({ 
      error: 'Internal server error during authentication',
      code: 'INTERNAL_ERROR'
    });
    return false;
  }
};