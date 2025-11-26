import { supabase } from '../db/supabase';
import { FormData, GeneratedCopy } from '../../src/types';
import { generateCopy } from '../../src/services/copyGenerator';

export interface Campaign {
  id: string;
  user_id: string;
  product_name: string;
  keywords?: string;
  campaign_type: string;
  form_data: FormData;
  generated_copy: GeneratedCopy;
  created_at: string;
  updated_at: string;
  optimized: boolean;
}

export interface CreateCampaignData {
  formData: FormData;
  userId: string;
}

export interface UpdateCampaignData {
  formData: Partial<FormData>;
  userId: string;
  campaignId: string;
}

export class CampaignService {
  static async createCampaign(data: CreateCampaignData): Promise<Campaign> {
    try {
      // Generate copy using the existing service
      const generatedCopy = generateCopy(data.formData);

      const campaignData = {
        user_id: data.userId,
        product_name: data.formData.productName,
        keywords: data.formData.keywords || null,
        campaign_type: data.formData.campaignType,
        form_data: data.formData,
        generated_copy: generatedCopy,
        optimized: false
      };

      const { data: campaign, error } = await supabase
        .from('campaigns')
        .insert([campaignData])
        .select()
        .single();

      if (error) {
        console.error('Database error creating campaign:', error);
        throw new Error(`Failed to create campaign: ${error.message}`);
      }

      return campaign;
    } catch (error) {
      console.error('Error in createCampaign:', error);
      throw error;
    }
  }

  static async getCampaignsByUserId(userId: string): Promise<Campaign[]> {
    try {
      const { data: campaigns, error } = await supabase
        .from('campaigns')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Database error fetching campaigns:', error);
        throw new Error(`Failed to fetch campaigns: ${error.message}`);
      }

      return campaigns || [];
    } catch (error) {
      console.error('Error in getCampaignsByUserId:', error);
      throw error;
    }
  }

  static async getCampaignById(campaignId: string, userId: string): Promise<Campaign | null> {
    try {
      const { data: campaign, error } = await supabase
        .from('campaigns')
        .select('*')
        .eq('id', campaignId)
        .eq('user_id', userId)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          // No rows returned
          return null;
        }
        console.error('Database error fetching campaign:', error);
        throw new Error(`Failed to fetch campaign: ${error.message}`);
      }

      return campaign;
    } catch (error) {
      console.error('Error in getCampaignById:', error);
      throw error;
    }
  }

  static async updateCampaign(data: UpdateCampaignData): Promise<Campaign> {
    try {
      // First, get the existing campaign to merge data
      const existingCampaign = await this.getCampaignById(data.campaignId, data.userId);
      
      if (!existingCampaign) {
        throw new Error('Campaign not found or access denied');
      }

      // Merge form data
      const updatedFormData = {
        ...existingCampaign.form_data,
        ...data.formData
      };

      // Regenerate copy with updated data
      const generatedCopy = generateCopy(updatedFormData);

      const updateData = {
        product_name: updatedFormData.productName,
        keywords: updatedFormData.keywords || null,
        campaign_type: updatedFormData.campaignType,
        form_data: updatedFormData,
        generated_copy: generatedCopy,
        updated_at: new Date().toISOString()
      };

      const { data: campaign, error } = await supabase
        .from('campaigns')
        .update(updateData)
        .eq('id', data.campaignId)
        .eq('user_id', data.userId)
        .select()
        .single();

      if (error) {
        console.error('Database error updating campaign:', error);
        throw new Error(`Failed to update campaign: ${error.message}`);
      }

      return campaign;
    } catch (error) {
      console.error('Error in updateCampaign:', error);
      throw error;
    }
  }

  static async deleteCampaign(campaignId: string, userId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('campaigns')
        .delete()
        .eq('id', campaignId)
        .eq('user_id', userId);

      if (error) {
        console.error('Database error deleting campaign:', error);
        throw new Error(`Failed to delete campaign: ${error.message}`);
      }

      return true;
    } catch (error) {
      console.error('Error in deleteCampaign:', error);
      throw error;
    }
  }

  static async optimizeCampaign(campaignId: string, userId: string): Promise<Campaign> {
    try {
      const existingCampaign = await this.getCampaignById(campaignId, userId);
      
      if (!existingCampaign) {
        throw new Error('Campaign not found or access denied');
      }

      // Mark as optimized and regenerate copy (could be enhanced with actual optimization logic)
      const optimizedCopy = generateCopy(existingCampaign.form_data);

      const { data: campaign, error } = await supabase
        .from('campaigns')
        .update({
          generated_copy: optimizedCopy,
          optimized: true,
          updated_at: new Date().toISOString()
        })
        .eq('id', campaignId)
        .eq('user_id', userId)
        .select()
        .single();

      if (error) {
        console.error('Database error optimizing campaign:', error);
        throw new Error(`Failed to optimize campaign: ${error.message}`);
      }

      return campaign;
    } catch (error) {
      console.error('Error in optimizeCampaign:', error);
      throw error;
    }
  }
}