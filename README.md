# Copyts - Portuguese Copywriting SaaS

A modern SaaS application for generating high-converting Portuguese copywriting campaigns using AI.

## Features

- 🎯 **Campaign Generation**: Create ads, email campaigns, video scripts, and headlines
- 🔐 **Secure Authentication**: Supabase Auth integration
- 📊 **Campaign Management**: Full CRUD operations for campaigns
- ✨ **Campaign Optimization**: AI-powered copy improvement
- 🛡️ **Data Validation**: Comprehensive input validation and sanitization
- 🚀 **Serverless Architecture**: Built for Vercel deployment

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for build tooling

### Backend
- **Vercel Functions** (Node.js serverless)
- **Supabase** for database and authentication
- **Row Level Security (RLS)** for data protection

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase account
- Vercel account (for deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd copyts
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project
   - Run the migration in `supabase/migrations/create_campaigns_table.sql`
   - Enable Row Level Security on the campaigns table

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Fill in your Supabase credentials:
   - `SUPABASE_URL`: Your Supabase project URL
   - `SUPABASE_ANON_KEY`: Your Supabase anonymous key
   - `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase service role key
   - `VITE_SUPABASE_URL`: Same as SUPABASE_URL (for frontend)
   - `VITE_SUPABASE_ANON_KEY`: Same as SUPABASE_ANON_KEY (for frontend)

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Test API endpoints locally**
   ```bash
   vercel dev
   ```

## API Documentation

### Authentication
All API endpoints require authentication via Supabase Auth. Include the access token in the Authorization header:
```
Authorization: Bearer <access_token>
```

### Endpoints

#### Campaigns

**GET /api/campaigns**
- Get all campaigns for the authenticated user
- Response: `{ success: true, data: Campaign[], count: number }`

**GET /api/campaigns?id={campaignId}**
- Get a specific campaign by ID
- Response: `{ success: true, data: Campaign }`

**POST /api/campaigns**
- Create a new campaign
- Body: `FormData` object
- Response: `{ success: true, data: Campaign, message: string }`

**PUT /api/campaigns?id={campaignId}**
- Update an existing campaign
- Body: Partial `FormData` object
- Response: `{ success: true, data: Campaign, message: string }`

**DELETE /api/campaigns?id={campaignId}**
- Delete a campaign
- Response: `{ success: true, message: string }`

**POST /api/campaigns/{id}/optimize**
- Optimize an existing campaign
- Response: `{ success: true, data: Campaign, message: string }`

### Data Validation

The API includes comprehensive validation for all input data:

- **Product Name**: 3-100 characters, minimum 2 words, alphanumeric + basic punctuation
- **Keywords**: 3-200 characters, minimum 2 words, alphanumeric + basic punctuation
- **Campaign Type**: Must be one of: `ads`, `roteiros`, `emails`, `headlines`
- **Campaign-specific fields**: Validated based on campaign type with appropriate constraints

### Error Handling

All endpoints return consistent error responses:
```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": [] // For validation errors
}
```

Common error codes:
- `UNAUTHORIZED`: Invalid or missing authentication
- `VALIDATION_ERROR`: Input validation failed
- `CAMPAIGN_NOT_FOUND`: Campaign doesn't exist or access denied
- `METHOD_NOT_ALLOWED`: HTTP method not supported
- `INTERNAL_ERROR`: Server error

## Database Schema

### Campaigns Table
```sql
campaigns (
  id uuid PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id),
  product_name text NOT NULL,
  keywords text,
  campaign_type text NOT NULL,
  form_data jsonb NOT NULL,
  generated_copy jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  optimized boolean DEFAULT false
)
```

## Deployment

### Vercel Deployment

1. **Connect your repository to Vercel**
2. **Set environment variables in Vercel dashboard**
3. **Deploy**
   ```bash
   vercel --prod
   ```

The `vercel.json` configuration ensures proper routing for API endpoints.

### Environment Variables for Production

Set these in your Vercel dashboard:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Security Features

- **Row Level Security (RLS)**: Users can only access their own campaigns
- **Input Validation**: Comprehensive validation prevents malicious input
- **Authentication Middleware**: All API routes require valid authentication
- **CORS Configuration**: Proper CORS headers for security
- **Error Handling**: Secure error messages that don't leak sensitive information

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.