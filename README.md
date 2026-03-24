# Full-Stack REST API Application on AWS

A Serverless CRUD API with React frontend deployed on AWS using Serverless Framework.

## Project Overview

This project demonstrates a complete full-stack application with:

- **Backend**: Serverless Framework with AWS Lambda, API Gateway, DynamoDB
- **Frontend**: Next.js with TypeScript, React Hook Form, Tailwind CSS
- **Deployment**: GitHub Actions CI/CD for automated deployments

## Architecture

```
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   Next App     │ ───► │  API Gateway    │ ───► │  AWS Lambda     │
│   (Frontend)    │      │  (REST API)     │      │  (5 Functions)  │
└─────────────────┘      └─────────────────┘      └─────────────────┘
                                                              │
                                                              ▼
                                                 ┌─────────────────┐
                                                 │   DynamoDB      │
                                                 │   (Database)    │
                                                 └─────────────────┘
```

## Project Structure

```
Test-Assessment2/
├── backend/
│   ├── src/
│   │   ├── handlers/
│   │   │   ├── createItem.ts    # POST /items
│   │   │   ├── getAllItems.ts   # GET /items
│   │   │   ├── getItem.ts       # GET /items/{id}
│   │   │   ├── updateItem.ts    # PUT /items/{id}
│   │   │   └── deleteItem.ts    # DELETE /items/{id}
│   │   └── types/
│   │       └── index.ts         # TypeScript interfaces
│   ├── serverless.yml           # Serverless Framework config
│   ├── package.json
│   └── .github/workflows/
│       └── deploy.yml            # CI/CD pipeline
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── page.tsx          # Home (redirects)
    │   │   ├── (auth)/login/     # Login/Signup page
    │   │   └── (dashboard)/items/ # Items management
    │   ├── components/
    │   │   ├── auth/auth-form.tsx
    │   │   ├── items/
    │   │   └── ui/               # shadcn/ui components
    │   ├── hooks/
    │   │   └── use-items.ts     # React hooks for CRUD
    │   └── lib/
    │       ├── api.ts            # API client
    │       ├── schemas.ts        # Zod validation
    │       └── auth.ts
    ├── .env                      # Environment variables
    └── package.json
```

## API Endpoints

| Method | Endpoint    | Description     |
| ------ | ----------- | --------------- |
| POST   | /items      | Create new item |
| GET    | /items      | Get all items   |
| GET    | /items/{id} | Get item by ID  |
| PUT    | /items/{id} | Update item     |
| DELETE | /items/{id} | Delete item     |

## Features Implemented

### Backend

- ✅ Serverless Framework with TypeScript
- ✅ 5 Lambda functions for CRUD operations
- ✅ DynamoDB table with pay-per-request billing
- ✅ API Gateway with CORS enabled
- ✅ IAM roles for Lambda-DynamoDB access
- ✅ GitHub Actions CI/CD pipeline (dev/prod stages)
- ✅ Reserved keyword handling in DynamoDB updates

### Frontend

- ✅ Next.js 14 with App Router
- ✅ TypeScript
- ✅ React Hook Form + Zod validation
- ✅ Tailwind CSS (shadcn/ui components)
- ✅ Login/Signup forms with Cognito integration
- ✅ Demo login (no auth required)
- ✅ Responsive design
- ✅ CRUD operations with loading states
- ✅ Error handling

## Setup Instructions

### Prerequisites

- Node.js 18+
- AWS Account
- GitHub Account

### 1. Clone Repository

```bash
git clone <repository-url>
cd Test-Assessment2
```

### 2. Backend Setup

```bash
cd backend
npm install

# Deploy to dev
npm run deploy:dev

# Deploy to prod
npm run deploy:prod
```

### 3. Frontend Setup

```bash
cd frontend
npm install

# Development
npm run dev
```

### 4. Configure Environment Variables

**Backend** (optional - uses defaults):

- `AWS_REGION`: AWS region (default: us-east-1)

**Frontend** (update `.env`):

```
NEXT_PUBLIC_API_URL=https://your-api-endpoint.execute-api.us-east-1.amazonaws.com/dev
NEXT_PUBLIC_COGNITO_USER_POOL_ID=us-east-1_XXXXXXXXX
NEXT_PUBLIC_COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 5. Setup GitHub Actions

1. Go to **AWS Console** > **IAM** > **Users** > **serverless-admin**
2. Create access key (Security credentials tab)
3. Go to **GitHub** > **Repository Settings** > **Secrets and variables** > **Actions**
4. Add secrets:
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`
   - `AWS_REGION` (us-east-1)

### 6. Deploy Frontend

**Option A: Vercel (Recommended)**

```bash
npm i -g vercel
vercel
```

**Option B: Netlify**

```bash
npm i -g netlify-cli
netlify deploy --prod
```

**Option C: AWS S3 + CloudFront**

- Create S3 bucket for static website hosting
- Upload build output
- Configure CloudFront distribution

## IAM Permissions Required

For Serverless deployment, attach these managed policies to your IAM user:

- `AWSCloudFormationFullAccess`
- `AmazonS3FullAccess`
- `AmazonAPIGatewayAdministrator`
- `AWSLambdaFullAccess`
- `IAMFullAccess`
- `AmazonDynamoDBFullAccess`
- `CloudWatchLogsFullAccess`

## Running Locally

### Backend (with serverless-offline)

```bash
cd backend
npm run offline
# API available at http://localhost:4000/dev
```

### Frontend

```bash
cd frontend
npm run dev
# App available at http://localhost:3000
```

## Deployment URLs

**Backend API**: `https://kra1azvvh9.execute-api.us-east-1.amazonaws.com/dev`

**Frontend**: [To be added after deployment]

## Demo Credentials

Click "Try Demo (No Auth)" on the login page to access the app without AWS Cognito setup.

## Assessment Checklist

- [x] Serverless Framework REST API
- [x] CRUD functionality (Create, Read, Update, Delete)
- [x] DynamoDB integration (not using API Gateway proxy)
- [x] TypeScript
- [x] Node.js backend
- [x] React frontend
- [x] Modern UI with Tailwind CSS
- [x] Responsive design
- [x] CI/CD pipeline (GitHub Actions)
- [x] Multi-stage deployments (dev/prod)
- [ ] AWS Cognito authentication (optional)
- [ ] Unit tests (optional)
- [ ] Video demonstration (optional)

## Notes

- The app uses a demo login mode by default (no Cognito required)
- For production, configure AWS Cognito User Pool and update environment variables
- The backend uses `ExpressionAttributeNames` to handle DynamoDB reserved keywords

## License

MIT
