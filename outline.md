# BiznesKok - Project Outline

## Project Structure

```
bizneskok-platform/
├── frontend/                 # Next.js Frontend Application
│   ├── src/
│   │   ├── app/             # App Router (Next.js 13+)
│   │   │   ├── (auth)/      # Authentication routes
│   │   │   ├── (main)/      # Main application routes
│   │   │   ├── admin/       # Admin panel routes
│   │   │   └── api/         # API routes
│   │   ├── components/      # React components
│   │   ├── lib/             # Utilities and helpers
│   │   ├── hooks/           # Custom React hooks
│   │   ├── store/           # State management (Zustand)
│   │   ├── types/           # TypeScript types
│   │   └── styles/          # Global styles and themes
│   ├── public/              # Static assets
│   └── package.json
├── backend/                 # Node.js Backend API
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # Database models
│   │   ├── middleware/      # Custom middleware
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Utility functions
│   │   ├── config/          # Configuration files
│   │   └── routes/          # API routes
│   └── package.json
├── shared/                  # Shared types and utilities
└── deployment/              # Deployment configurations
```

## Frontend Architecture

### Core Technologies
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **State Management**: Zustand
- **UI Components**: Custom components with Radix UI primitives
- **Animation**: Anime.js, Framer Motion
- **Charts**: ECharts.js with custom gold theme
- **File Upload**: React Dropzone
- **Rich Text**: TipTap Editor

### Page Structure
1. **Landing Page** (`/`)
   - Hero section with animated background
   - Featured projects carousel
   - Category showcase
   - Statistics dashboard
   - Call-to-action sections

2. **Authentication Pages** (`/auth/*`)
   - Login with multiple methods
   - Registration with role selection
   - Password reset flow
   - Email verification

3. **Entrepreneur Dashboard** (`/dashboard/entrepreneur/*`)
   - Project management interface
   - Analytics and insights
   - Message center
   - Profile settings

4. **Investor Dashboard** (`/dashboard/investor/*`)
   - Project discovery grid
   - Advanced filtering system
   - Saved projects collection
   - Investment tracking

5. **Admin Panel** (`/admin/*`)
   - User management interface
   - Project moderation tools
   - Analytics dashboard
   - Content management

### Key Components
- **Navigation**: Responsive header with role-based menus
- **Project Cards**: Interactive cards with hover effects
- **Filter Panel**: Advanced filtering with real-time updates
- **Chat Interface**: Real-time messaging with file sharing
- **Upload Manager**: Multi-file upload with progress tracking
- **Analytics Charts**: Interactive data visualizations
- **Notification System**: Toast notifications and alerts

## Backend Architecture

### Core Technologies
- **Runtime**: Node.js with Express
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT + Firebase Auth
- **File Storage**: Firebase Storage / AWS S3
- **Real-time**: Socket.io for chat
- **Email**: Nodemailer with SMTP
- **Payment**: Stripe Integration
- **SMS**: Twilio for phone verification

### API Endpoints

#### Authentication (`/api/auth/*`)
- `POST /register` - User registration
- `POST /login` - Email/password login
- `POST /google-login` - Google OAuth
- `POST /phone-verify` - Phone verification
- `POST /reset-password` - Password reset
- `POST /logout` - User logout

#### Users (`/api/users/*`)
- `GET /profile` - Get user profile
- `PUT /profile` - Update profile
- `GET /:id` - Get public user profile
- `POST /follow` - Follow/unfollow user
- `GET /notifications` - Get notifications

#### Projects (`/api/projects/*`)
- `GET /` - List projects with filters
- `GET /:id` - Get project details
- `POST /` - Create new project
- `PUT /:id` - Update project
- `DELETE /:id` - Delete project
- `POST /:id/like` - Like/unlike project
- `POST /:id/save` - Save/unsave project
- `GET /:id/analytics` - Project analytics

#### Chat (`/api/chat/*`)
- `GET /conversations` - Get user conversations
- `GET /:id/messages` - Get message history
- `POST /:id/messages` - Send message
- `POST /:id/files` - Upload chat files
- `PUT /:id/read` - Mark as read

#### Admin (`/api/admin/*`)
- `GET /users` - List all users
- `PUT /users/:id/block` - Block/unblock user
- `GET /projects` - List all projects
- `PUT /projects/:id/approve` - Approve/reject project
- `GET /statistics` - Platform statistics
- `POST /notifications` - Send global notification

### Database Schema

#### User Model
```typescript
{
  _id: ObjectId,
  email: string,
  password: string (hashed),
  role: 'entrepreneur' | 'investor' | 'admin',
  profile: {
    firstName: string,
    lastName: string,
    avatar: string,
    phone: string,
    location: string,
    bio: string,
    company: string,
    position: string
  },
  preferences: {
    language: string,
    notifications: boolean,
    privacy: object
  },
  subscription: {
    type: 'free' | 'premium',
    expiresAt: Date
  },
  isVerified: boolean,
  isBlocked: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### Project Model
```typescript
{
  _id: ObjectId,
  title: string,
  description: string,
  category: string,
  location: string,
  investmentAmount: number,
  offeredPercentage: number,
  images: string[],
  video: string,
  presentation: string,
  entrepreneur: ObjectId (ref: User),
  status: 'draft' | 'pending' | 'approved' | 'rejected',
  analytics: {
    views: number,
    likes: number,
    saves: number,
    contacts: number
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### Chat Models
```typescript
// Conversation
{
  _id: ObjectId,
  participants: ObjectId[] (ref: User),
  lastMessage: string,
  updatedAt: Date,
  createdAt: Date
}

// Message
{
  _id: ObjectId,
  conversation: ObjectId (ref: Conversation),
  sender: ObjectId (ref: User),
  type: 'text' | 'image' | 'video' | 'file',
  content: string,
  fileUrl: string,
  fileName: string,
  fileSize: number,
  isRead: boolean,
  createdAt: Date
}
```

## Shared Resources

### Type Definitions
- User types and interfaces
- Project interfaces
- Chat message types
- API response types
- Form validation types

### Utility Functions
- Date formatting utilities
- Currency formatting
- File upload utilities
- Validation helpers
- Encryption utilities

## Deployment Configuration

### Environment Variables
```env
# Frontend
NEXT_PUBLIC_API_URL=https://api.bizneskok.gt.tc
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key

# Backend
MONGODB_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
FIREBASE_SERVICE_ACCOUNT=your_firebase_service_account
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=bizneskok@gmail.com
SMTP_PASS=your_app_password
STRIPE_SECRET_KEY=your_stripe_secret
```

### Hosting Setup
- **Frontend**: Vercel/Netlify with custom domain
- **Backend**: Railway/Render/Heroku
- **Database**: MongoDB Atlas
- **File Storage**: Firebase Storage
- **CDN**: Cloudflare for SSL and caching

This architecture provides a scalable, maintainable foundation for the BiznesKok platform while ensuring optimal performance and user experience.