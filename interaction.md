# BiznesKok - Interaction Design

## Platform Overview
BiznesKok is a premium investment platform connecting entrepreneurs (Telekeçi) with investors (Maýadar) in a sophisticated, multilingual environment.

## Core User Interactions

### 1. Authentication Flow
- **Multi-language Landing**: Auto-detect device language, allow manual switching
- **Registration**: Role selection (Entrepreneur/Investor), email verification
- **Login Options**: Email/password, Google OAuth, phone verification
- **Password Recovery**: Email-based reset via bizneskok@gmail.com SMTP

### 2. Entrepreneur Dashboard
- **Project Creation Wizard**: Multi-step form with rich media uploads
- **Project Management**: Edit, delete, view analytics (views, saves, investor interest)
- **Media Upload**: Drag-and-drop for photos (10 max), video (MP4), PDF presentation
- **Analytics Dashboard**: Visual charts showing project performance
- **Chat Integration**: Direct messaging with interested investors

### 3. Investor Experience
- **Project Discovery**: Grid/list view with rich filtering
- **Advanced Filters**: Category, investment amount, region, trending, newest
- **Project Details**: Full-screen view with entrepreneur profile
- **Interaction Actions**: Like, save, follow creator, send message
- **Saved Projects**: Personal collection with notifications

### 4. Real-time Chat System
- **Conversational UI**: WhatsApp-style interface
- **Media Sharing**: Photo, video, document attachments
- **Status Indicators**: Online/offline, typing, message seen
- **File Preview**: In-chat document and media previews
- **Search Functionality**: Search through message history

### 5. Admin Panel Interactions
- **User Management**: Block/unblock with confirmation dialogs
- **Project Moderation**: Approve/reject with feedback
- **Statistics Dashboard**: Interactive charts and metrics
- **Global Notifications**: Rich text editor for announcements
- **Content Management**: Banner uploads with preview

### 6. Premium Features
- **Subscription Flow**: Card, Google Pay, Apple Pay integration
- **Premium Badges**: Visual indicators throughout platform
- **Boost Management**: Project promotion controls
- **Priority Access**: Enhanced visibility settings

### 7. Homepage Interactions
- **Dynamic Banner**: Auto-rotating carousel with manual controls
- **Category Navigation**: Visual category cards with hover effects
- **Project Cards**: Hover reveals additional actions
- **Search Bar**: Auto-complete with recent searches
- **Notification Bell**: Dropdown with recent activities

## Key Interaction Patterns

### Navigation
- Persistent top navigation with role-based menu items
- Breadcrumb navigation for deep pages
- Quick action floating buttons

### Feedback Systems
- Toast notifications for all actions
- Loading states with progress indicators
- Success/error animations
- Confirmation dialogs for destructive actions

### Mobile Optimization
- Touch-friendly button sizes (44px minimum)
- Swipe gestures for navigation
- Pull-to-refresh functionality
- Bottom sheet modals for mobile actions

### Accessibility
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode option
- Font size adjustment controls

## User Journey Maps

### New Entrepreneur Registration
1. Language selection → Role selection → Email signup → Profile setup → Project creation → Verification → Dashboard

### Investor Discovery Flow
1. Browse homepage → Apply filters → View project details → Contact entrepreneur → Chat conversation → Follow project

### Admin Moderation Workflow
1. Dashboard alerts → Review flagged content → Take action → Send notification → Update statistics

## Interactive Components

### Project Cards
- Hover: Reveal investment amount and category
- Click: Navigate to detailed view
- Actions: Save, share, report

### Chat Interface
- Input: Rich text with media attachments
- Messages: Swipe for reply, long-press for options
- Status: Real-time typing and delivery indicators

### Filter Panel
- Collapsible sidebar on desktop
- Bottom sheet on mobile
- Real-time results update
- Save filter preferences

### Analytics Dashboard
- Interactive charts with drill-down
- Date range selectors
- Export functionality
- Real-time data updates

This interaction design ensures a seamless, professional experience that matches the luxury branding while maintaining usability across all user types and devices.