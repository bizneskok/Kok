# BiznesKok - Premium Investment Platform

A sophisticated, multilingual platform connecting entrepreneurs with investors in a luxury-designed environment.

## 🌟 Features

### Core Functionality
- **Multi-language Support**: Turkmen, Russian, English
- **Role-based Access**: Entrepreneurs, Investors, Admins
- **Real-time Chat**: Secure messaging with file sharing
- **Premium Subscriptions**: Enhanced features and visibility
- **Advanced Search & Filtering**: Find the right opportunities
- **Analytics Dashboard**: Track performance and engagement

### Technical Features
- **Modern Architecture**: Next.js + Node.js + MongoDB
- **Real-time Updates**: Socket.io for instant communication
- **Secure Authentication**: JWT + Firebase Auth
- **File Storage**: Cloudinary for media management
- **Payment Processing**: Stripe integration
- **Responsive Design**: Mobile-first approach

## 🎨 Design

### Luxury Theme
- **Color Palette**: Black (#0A0A0A), Gold (#D4AF37), White (#FFFFFF)
- **Typography**: Playfair Display, Inter, Crimson Text
- **Visual Effects**: Anime.js, Framer Motion, Pixi.js
- **Premium Feel**: Sophisticated animations and interactions

### User Experience
- **Intuitive Navigation**: Clear user flows
- **Accessibility**: WCAG compliant
- **Performance**: Optimized loading and interactions
- **Mobile Responsive**: Seamless across all devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB 6.0+
- Docker and Docker Compose (for containerized deployment)
- Git

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/bizneskok-platform.git
cd bizneskok-platform
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

3. **Setup Frontend**
```bash
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local with your configuration
npm run dev
```

4. **Access the Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Production Deployment

See [deployment guide](deployment/README.md) for detailed instructions.

```bash
# Automated deployment
chmod +x deployment/deploy.sh
sudo ./deployment/deploy.sh
```

## 📁 Project Structure

```
bizneskok-platform/
├── frontend/                 # Next.js Frontend Application
│   ├── src/
│   │   ├── app/             # App Router (Next.js 13+)
│   │   ├── components/      # React Components
│   │   ├── lib/             # Utilities and Helpers
│   │   ├── hooks/           # Custom React Hooks
│   │   ├── store/           # State Management (Zustand)
│   │   └── types/           # TypeScript Types
│   ├── public/              # Static Assets
│   └── package.json
├── backend/                 # Node.js Backend API
│   ├── src/
│   │   ├── controllers/     # Route Controllers
│   │   ├── models/          # Database Models
│   │   ├── middleware/      # Custom Middleware
│   │   ├── services/        # Business Logic
│   │   ├── routes/          # API Routes
│   │   └── utils/           # Utility Functions
│   └── package.json
├── deployment/              # Deployment Configuration
│   ├── docker-compose.yml
│   ├── nginx/
│   ├── deploy.sh
│   └── README.md
└── shared/                  # Shared Types and Utilities
```

## 🛠 Technology Stack

### Frontend
- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Animation**: Framer Motion, Anime.js
- **Charts**: ECharts.js
- **UI Components**: Custom components

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + Firebase Auth
- **Real-time**: Socket.io
- **File Storage**: Cloudinary
- **Payments**: Stripe
- **Email**: Nodemailer

### Infrastructure
- **Containerization**: Docker
- **Reverse Proxy**: Nginx
- **SSL**: Let's Encrypt
- **Monitoring**: Custom logging
- **CDN**: Cloudflare (recommended)

## 🔧 Configuration

### Environment Variables

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=https://api.bizneskok.gt.tc
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
```

#### Backend (.env)
```env
NODE_ENV=production
MONGODB_URI=mongodb://localhost:27017/bizneskok
JWT_SECRET=your_jwt_secret
SMTP_HOST=smtp.gmail.com
SMTP_USER=bizneskok@gmail.com
STRIPE_SECRET_KEY=your_stripe_secret
```

### Database Configuration

MongoDB connection with automatic failover and connection pooling:
```javascript
mongoose.connect(process.env.MONGODB_URI, {
  // Mongoose 7+ handles these automatically
})
```

## 📱 User Types

### Entrepreneurs (Telekeçi)
- Create and manage business projects
- Upload media and documents
- Track project analytics
- Communicate with investors
- Manage profile and settings

### Investors (Maýadar)
- Browse and filter projects
- Save favorite projects
- Contact entrepreneurs
- Track investment portfolio
- Access premium features

### Admins
- Manage all users and projects
- Moderate content
- View platform analytics
- Send notifications
- Configure system settings

## 🏗 Architecture

### Authentication Flow
1. User registration with email verification
2. JWT token generation
3. Secure password hashing (bcrypt)
4. Role-based access control
5. Session management

### Project Management
1. Project creation with media upload
2. Approval workflow
3. Analytics tracking
4. Search and filtering
5. Featured/premium promotion

### Real-time Communication
1. Socket.io for instant messaging
2. File sharing capabilities
3. Typing indicators
4. Message status tracking
5. Notification system

### Payment Processing
1. Stripe integration
2. Subscription management
3. Premium feature activation
4. Invoice generation
5. Payment history

## 🔒 Security

### Authentication & Authorization
- JWT tokens with refresh mechanism
- Role-based access control
- Email verification
- Password reset functionality
- Session management

### Data Protection
- HTTPS encryption
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- CSRF tokens

### Infrastructure Security
- Firewall configuration
- Rate limiting
- Security headers
- Container security
- Regular security updates

## 📊 Analytics

### Project Analytics
- View counts
- Like/save metrics
- Contact requests
- Conversion rates
- Geographic data

### User Analytics
- Registration metrics
- Activity tracking
- Engagement rates
- Premium conversion
- Retention analysis

### Platform Analytics
- Total users and projects
- Investment amounts
- Success rates
- Popular categories
- Geographic distribution

## 🚀 Performance

### Optimization Techniques
- Image compression and lazy loading
- Code splitting and tree shaking
- Database indexing and query optimization
- Caching strategies (Redis)
- CDN integration
- Service worker implementation

### Monitoring
- Health check endpoints
- Error logging and tracking
- Performance metrics
- Uptime monitoring
- Resource usage tracking

## 🌐 Internationalization

### Supported Languages
- **Turkmen (tk)**: Primary language
- **Russian (ru)**: Secondary language
- **English (en)**: International language

### Implementation
- Next.js i18n routing
- Dynamic content loading
- RTL support
- Date/number formatting
- Cultural adaptations

## 📱 Mobile Support

### Responsive Design
- Mobile-first approach
- Flexible grid system
- Touch-friendly interactions
- Optimized images
- Fast loading times

### Progressive Web App
- Service worker
- Offline support
- Push notifications
- App-like experience
- Installation prompt

## 🔄 Deployment

### Development
```bash
# Frontend
cd frontend && npm run dev

# Backend
cd backend && npm run dev
```

### Staging
```bash
docker-compose -f deployment/docker-compose.staging.yml up -d
```

### Production
```bash
# Automated deployment
sudo ./deployment/deploy.sh

# Manual deployment
cd deployment
docker-compose build
docker-compose up -d
```

## 🧪 Testing

### Unit Tests
```bash
# Frontend
cd frontend && npm test

# Backend
cd backend && npm test
```

### Integration Tests
```bash
# Run full test suite
npm run test:integration
```

### E2E Tests
```bash
# Run end-to-end tests
npm run test:e2e
```

## 📄 API Documentation

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
```

### Users
```
GET    /api/users/profile
PUT    /api/users/profile
GET    /api/users/:id
POST   /api/users/follow
GET    /api/users/notifications
```

### Projects
```
GET    /api/projects
POST   /api/projects
GET    /api/projects/:id
PUT    /api/projects/:id
DELETE /api/projects/:id
POST   /api/projects/:id/like
POST   /api/projects/:id/save
```

### Chat
```
GET    /api/chat/conversations
GET    /api/chat/:id/messages
POST   /api/chat/:id/messages
POST   /api/chat/:id/files
PUT    /api/chat/:id/read
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write comprehensive tests
- Use conventional commit messages
- Document new features
- Maintain code quality

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Project Lead**: [Your Name]
- **Backend Development**: [Backend Team]
- **Frontend Development**: [Frontend Team]
- **UI/UX Design**: [Design Team]
- **DevOps**: [DevOps Team]

## 📞 Support

For support and questions:
- Email: bizneskok@gmail.com
- Documentation: [Wiki](https://github.com/yourusername/bizneskok-platform/wiki)
- Issues: [GitHub Issues](https://github.com/yourusername/bizneskok-platform/issues)

## 🙏 Acknowledgments

- Thanks to all contributors
- Special thanks to the open-source community
- Inspired by modern investment platforms
- Built with love for entrepreneurs and investors

## 📈 Roadmap

### Phase 1: Core Platform ✅
- [x] User authentication
- [x] Project management
- [x] Basic chat system
- [x] Payment integration

### Phase 2: Advanced Features 🚧
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] AI-powered matching
- [ ] Video conferencing

### Phase 3: Scale & Optimize 📋
- [ ] Microservices architecture
- [ ] Multi-region deployment
- [ ] Advanced caching
- [ ] Performance optimization

---

**Built with ❤️ for entrepreneurs and investors**

*Copyright © 2024 BiznesKok. All rights reserved.*